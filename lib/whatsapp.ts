import { contact } from '../data/contact';

const digits = contact.mainPhone.replace(/[^0-9]/g, '');
const number = digits.startsWith('0') ? `92${digits.slice(1)}` : digits.startsWith('92') ? digits : `92${digits}`;

export const whatsappUrl = (message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const whatsappChatUrl = whatsappUrl('Assalamualaikum, May i call you on whatsaap?');

export const telUrl = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;
