import React from 'react';

// Owner / data-controller details (2026-12-11). One source for the footer, the Business
// Information page and the privacy policy — keep in line with the business registration.
export const BUSINESS = {
  nameVi: 'Hộ Kinh Doanh Thi IELTS Ta Jun',
  nameEn: 'Thi IELTS Ta Jun Household Business',
  ownerVi: 'Lê Tiết An',
  ownerEn: 'LE TIET AN',
  taxId: '072091003266',
  addressVi: '105 Đường 5B, Khu phố Hòa Phú 3, Phường Bình Dương, Thành phố Hồ Chí Minh, Việt Nam',
  addressEn: '105 Street 5B, Hoa Phu 3 Quarter, Binh Duong Ward, Ho Chi Minh City, Vietnam',
  email: 'EnglishOnComputer.global@gmail.com',
  whatsappDisplay: '+84 964 996 195',
  whatsappUrl: 'https://wa.me/84964996195',
};

// Compact owner block for the site footer.
export const OwnerInfoBlock = () => (
  <div className="text-xs text-gray-500 leading-relaxed max-w-3xl mx-auto text-center space-y-0.5">
    <p className="font-semibold text-gray-600 uppercase tracking-wide">Owner information</p>
    <p><span className="font-medium">Operator:</span> {BUSINESS.nameEn} ({BUSINESS.nameVi})</p>
    <p><span className="font-medium">Business owner:</span> {BUSINESS.ownerEn} · <span className="font-medium">Tax ID / Business Reg. No.:</span> {BUSINESS.taxId}</p>
    <p><span className="font-medium">Address:</span> {BUSINESS.addressEn}</p>
    <p>
      <span className="font-medium">Email:</span>{' '}
      <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#0096b1] break-all">{BUSINESS.email}</a>
      {' '}| <span className="font-medium">Hotline (WhatsApp):</span>{' '}
      <a href={BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#0096b1]">{BUSINESS.whatsappDisplay}</a>
    </p>
  </div>
);
