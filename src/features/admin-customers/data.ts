export interface Customer {
  id: string
  code: string
  name: string
  email: string
  dealer: string
}

export const CUSTOMERS: Customer[] = [
  { id: '1', code: 'CU-001', name: 'Nguyễn Minh Anh', email: 'minhanh@email.com', dealer: 'Trần Hoàng Nam' },
  { id: '2', code: 'CU-002', name: 'Trần Quốc Bảo', email: 'quocbao@email.com', dealer: 'Trần Hoàng Nam' },
  { id: '3', code: 'CU-003', name: 'Lê Thảo Vy', email: 'thaovy@email.com', dealer: 'Trần Hoàng Nam' },
  { id: '4', code: 'CU-004', name: 'Phạm Đức Huy', email: 'duchuy@email.com', dealer: 'Nguyễn Hải Long' },
  { id: '5', code: 'CU-005', name: 'Võ Khánh Linh', email: 'khanhlinh@email.com', dealer: 'Nguyễn Hải Long' },
]

export const PAGE_SIZE = 5
