// components/RiwayatStatusForm.tsx
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { Briefcase, GraduationCap, School, UserCircle } from 'lucide-react';

type StatusPekerjaan = 'SEKOLAH' | 'KULIAH' | 'BEKERJA' | 'MENGANGGUR' | 'MAGANG';

interface RiwayatStatus {
  id: string;
  pengguna_id: string;
  status_lama: StatusPekerjaan | null;
  status_baru: StatusPekerjaan;
  keterangan: string | null;
  nama_perusahaan: string | null;
  posisi: string | null;
  tanggal_mulai_kerja: string | null;
  gaji_perkiraan: number | null;
  nama_universitas: string | null;
  jurusan_kuliah: string | null;
  semester: number | null;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  dibuat_pada: string;
}

interface RiwayatStatusFormProps {
  mode: 'create' | 'edit' | 'view';
  initialData: RiwayatStatus | null;
  users: { id: string; nama: string; email: string }[];
  selectedUserId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export function RiwayatStatusForm({
  mode,
  initialData,
  users,
  selectedUserId,
  onSuccess,
  onCancel,
}: RiwayatStatusFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    pengguna_id: selectedUserId,
    status_baru: 'BEKERJA' as StatusPekerjaan,
    keterangan: '',
    nama_perusahaan: '',
    posisi: '',
    tanggal_mulai_kerja: '',
    gaji_perkiraan: '',
    nama_universitas: '',
    jurusan_kuliah: '',
    semester: '',
    tanggal_mulai: new Date().toISOString().split('T')[0],
    tanggal_selesai: '',
  });

  useEffect(() => {
    if (initialData && mode !== 'create') {
      setFormData({
        pengguna_id: initialData.pengguna_id,
        status_baru: initialData.status_baru,
        keterangan: initialData.keterangan || '',
        nama_perusahaan: initialData.nama_perusahaan || '',
        posisi: initialData.posisi || '',
        tanggal_mulai_kerja: initialData.tanggal_mulai_kerja || '',
        gaji_perkiraan: initialData.gaji_perkiraan?.toString() || '',
        nama_universitas: initialData.nama_universitas || '',
        jurusan_kuliah: initialData.jurusan_kuliah || '',
        semester: initialData.semester?.toString() || '',
        tanggal_mulai: initialData.tanggal_mulai,
        tanggal_selesai: initialData.tanggal_selesai || '',
      });
    }
  }, [initialData, mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        gaji_perkiraan: formData.gaji_perkiraan ? parseInt(formData.gaji_perkiraan) : null,
        semester: formData.semester ? parseInt(formData.semester) : null,
        tanggal_mulai_kerja: formData.tanggal_mulai_kerja || null,
        tanggal_selesai: formData.tanggal_selesai || null,
      };

      let response;
      if (mode === 'create') {
        response = await fetch('/api/riwayat-status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submitData),
        });
      } else {
        response = await fetch(`/api/riwayat-status?id=${initialData?.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submitData),
        });
      }

      if (response.ok) {
        toast.success(mode === 'create' ? 'Riwayat berhasil ditambahkan' : 'Riwayat berhasil diupdate');
        onSuccess();
      } else {
        const error = await response.json();
        toast.error(error.error || 'Terjadi kesalahan');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Terjadi kesalahan saat menyimpan data');
    } finally {
      setLoading(false);
    }
  };

  const isViewMode = mode === 'view';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* User Selection */}
      <div>
        <Label>Pengguna</Label>
        <Select
          value={formData.pengguna_id || ''}
          onValueChange={(value: string | null) => value && setFormData({ ...formData, pengguna_id: value })}
          disabled={isViewMode}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {users.map((user) => (
              <SelectItem key={user.id} value={user.id}>
                {user.nama} - {user.email}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status Selection */}
      <div>
        <Label>Status Baru</Label>
        <Select
          value={formData.status_baru}
          onValueChange={(value: StatusPekerjaan | null) => value && setFormData({ ...formData, status_baru: value })}
          disabled={isViewMode}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="BEKERJA">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Bekerja
              </div>
            </SelectItem>
            <SelectItem value="KULIAH">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Kuliah
              </div>
            </SelectItem>
            <SelectItem value="SEKOLAH">
              <div className="flex items-center gap-2">
                <School className="w-4 h-4" /> Sekolah
              </div>
            </SelectItem>
            <SelectItem value="MENGANGGUR">
              <div className="flex items-center gap-2">
                <UserCircle className="w-4 h-4" /> Menganggur
              </div>
            </SelectItem>
            <SelectItem value="MAGANG">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Magang
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Working Fields */}
      {formData.status_baru === 'BEKERJA' && (
        <div className="space-y-4 border p-4 rounded-lg bg-gray-50">
          <h3 className="font-semibold">Informasi Pekerjaan</h3>
          <div>
            <Label>Nama Perusahaan</Label>
            <Input
              value={formData.nama_perusahaan}
              onChange={(e) => setFormData({ ...formData, nama_perusahaan: e.target.value })}
              disabled={isViewMode}
              required={formData.status_baru === 'BEKERJA'}
            />
          </div>
          <div>
            <Label>Posisi</Label>
            <Input
              value={formData.posisi}
              onChange={(e) => setFormData({ ...formData, posisi: e.target.value })}
              disabled={isViewMode}
              required={formData.status_baru === 'BEKERJA'}
            />
          </div>
          <div>
            <Label>Tanggal Mulai Kerja</Label>
            <Input
              type="date"
              value={formData.tanggal_mulai_kerja}
              onChange={(e) => setFormData({ ...formData, tanggal_mulai_kerja: e.target.value })}
              disabled={isViewMode}
            />
          </div>
          <div>
            <Label>Gaji Perkiraan</Label>
            <Input
              type="number"
              placeholder="Contoh: 5000000"
              value={formData.gaji_perkiraan}
              onChange={(e) => setFormData({ ...formData, gaji_perkiraan: e.target.value })}
              disabled={isViewMode}
            />
          </div>
        </div>
      )}

      {/* College Fields */}
      {formData.status_baru === 'KULIAH' && (
        <div className="space-y-4 border p-4 rounded-lg bg-gray-50">
          <h3 className="font-semibold">Informasi Perkuliahan</h3>
          <div>
            <Label>Nama Universitas</Label>
            <Input
              value={formData.nama_universitas}
              onChange={(e) => setFormData({ ...formData, nama_universitas: e.target.value })}
              disabled={isViewMode}
              required={formData.status_baru === 'KULIAH'}
            />
          </div>
          <div>
            <Label>Jurusan</Label>
            <Input
              value={formData.jurusan_kuliah}
              onChange={(e) => setFormData({ ...formData, jurusan_kuliah: e.target.value })}
              disabled={isViewMode}
              required={formData.status_baru === 'KULIAH'}
            />
          </div>
          <div>
            <Label>Semester</Label>
            <Input
              type="number"
              min="1"
              max="14"
              value={formData.semester}
              onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
              disabled={isViewMode}
              required={formData.status_baru === 'KULIAH'}
            />
          </div>
        </div>
      )}

      {/* General Fields */}
      <div>
        <Label>Tanggal Mulai Status</Label>
        <Input
          type="date"
          value={formData.tanggal_mulai}
          onChange={(e) => setFormData({ ...formData, tanggal_mulai: e.target.value })}
          disabled={isViewMode}
          required
        />
      </div>

      <div>
        <Label>Tanggal Selesai (Opsional)</Label>
        <Input
          type="date"
          value={formData.tanggal_selesai}
          onChange={(e) => setFormData({ ...formData, tanggal_selesai: e.target.value })}
          disabled={isViewMode}
        />
      </div>

      <div>
        <Label>Keterangan</Label>
        <Textarea
          value={formData.keterangan}
          onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
          disabled={isViewMode}
          rows={3}
          placeholder="Tambahkan keterangan jika diperlukan..."
        />
      </div>

      {!isViewMode && (
        <div className="flex gap-2 justify-end">
          <Button type="button" variant="outline" onClick={onCancel}>
            Batal
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Menyimpan...' : mode === 'create' ? 'Simpan' : 'Update'}
          </Button>
        </div>
      )}
    </form>
  );
}