export type AdminShowroom = {
  code: string
  name: string
  city: string
  country: string
  address: string
  phone: string
  email: string
  hours: string
  status: string
  requests: number
  dealers: number
}

export const SHOWROOMS: AdminShowroom[] = [
  {
    code: 'SR-001',
    name: 'LAMBORGHINI HỒ CHÍ MINH',
    city: 'Hồ Chí Minh',
    country: 'Việt Nam',
    address: 'Khu vực Quận 7 · Địa chỉ minh họa cho thiết kế',
    phone: '+84 28 3800 0000',
    email: 'hcm@showroom.example',
    hours: 'Thứ Hai - Thứ Bảy · 09:00 - 18:00',
    status: 'Đang hoạt động',
    requests: 28,
    dealers: 7,
  },
  {
    code: 'SR-002',
    name: 'LAMBORGHINI HÀ NỘI',
    city: 'Hà Nội',
    country: 'Việt Nam',
    address: 'Khu vực Ba Đình · Địa chỉ minh họa cho thiết kế',
    phone: '+84 24 3200 0000',
    email: 'hanoi@showroom.example',
    hours: 'Thứ Hai - Thứ Bảy · 09:00 - 18:00',
    status: 'Đang hoạt động',
    requests: 18,
    dealers: 5,
  },
]

export const EMPTY_SHOWROOM: AdminShowroom = {
  code: 'SR-003',
  name: '',
  city: 'Hồ Chí Minh',
  country: 'Việt Nam',
  address: '',
  phone: '',
  email: '',
  hours: '',
  status: 'Đang hoạt động',
  requests: 0,
  dealers: 0,
}
