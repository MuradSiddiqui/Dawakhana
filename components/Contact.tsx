'use client';
import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { contact } from '../data/contact';
import { useLanguage } from '../lib/LanguageContext';
import { telUrl, whatsappChatUrl, whatsappUrl } from '../lib/whatsapp';

const empty = { name: '', email: '', phone: '', subject: '', message: '' };

export default function Contact() {
	const { t, isRTL } = useLanguage();
	const [formData, setFormData] = useState(empty);
	const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const message = `*New Contact Form Submission*

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone || 'Not provided'}
*Subject:* ${formData.subject || 'General Inquiry'}
*Message:* ${formData.message}

---
Sent from Mufeed e aam Dawakhana website`;

		try {
			window.open(whatsappUrl(message), '_blank');
			setSubmitStatus('success');
			setTimeout(() => {
				setFormData(empty);
				setSubmitStatus('idle');
			}, 3000);
		} catch {
			setSubmitStatus('error');
		}
	};

	const channels = [
		{ icon: Phone, title: contact.mainPhone, text: t('contact.callUs'), href: telUrl(contact.mainPhone), ltr: true },
		{ icon: MessageCircle, title: 'WhatsApp', text: t('contact.chatWhatsApp'), href: whatsappChatUrl, external: true },
		{ icon: Mail, title: contact.email, text: t('contact.sendEmail'), href: `mailto:${contact.email}`, ltr: true },
		{ icon: Facebook, title: 'Facebook', text: isRTL ? 'ہمیں فالو کریں' : 'Follow us', href: contact.facebookUrl, external: true },
		{ icon: Instagram, title: 'Instagram', text: isRTL ? 'ہمیں فالو کریں' : 'Follow us', href: contact.instagramUrl, external: true },
		{ icon: MapPin, title: isRTL ? t('addresses.hyderabad') : contact.headOfficeAddress, text: t('contact.headOffice') },
	];

	const label = 'mb-1.5 block font-medium text-leaf-900';

	return (
		<div className="container-site">
			<h2 className="section-title">{t('contact.title')}</h2>
			<p className="mt-3 text-lg text-ink-soft">{t('contact.subtitle')}</p>

			<div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
				<div className="min-w-0">
					<h3 className="text-ink-soft">{t('contact.contactPerson')}</h3>
					<p className="mt-1 font-display text-2xl font-semibold text-leaf-900">{isRTL ? t('about.founder.name') : contact.name.trim()}</p>
					<p className="text-lg text-ink-soft">{isRTL ? 'حکیم اور کلینک ڈائریکٹر' : 'Hakeem & Clinic Director'}</p>

					<h3 className="mt-10 text-ink-soft">{t('contact.contactDetails')}</h3>
					<ul className="mt-2 divide-y divide-leaf-100 border-y border-leaf-100">
						{channels.map(({ icon: Icon, title, text, href, external, ltr }) => {
							const body = (
								<>
									<span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-leaf-100 text-leaf-700 transition-colors duration-300 group-hover:bg-leaf-700 group-hover:text-white">
										<Icon className="h-5 w-5" aria-hidden="true" />
									</span>
									<span className="min-w-0">
										<bdi dir={ltr ? 'ltr' : undefined} className="block break-words text-lg font-semibold text-leaf-900">{title}</bdi>
										<span className="block text-ink-soft">{text}</span>
									</span>
								</>
							);
							return (
								<li key={title}>
									{href ? (
										<a href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} className="group flex items-center gap-4 py-4">{body}</a>
									) : (
										<div className="flex items-center gap-4 py-4">{body}</div>
									)}
								</li>
							);
						})}
					</ul>
				</div>

				<div className="reveal rounded-[2rem] bg-leaf-50 p-5 sm:p-10">
					<h3 className="font-display text-2xl font-semibold text-leaf-900">{t('contact.sendMessage')}</h3>

					<div aria-live="polite">
						{submitStatus === 'success' && (
							<div className="panel-in mt-6 flex items-start gap-3 rounded-2xl bg-leaf-200 p-4 text-leaf-900">
								<CheckCircle className="mt-0.5 h-6 w-6 flex-none" aria-hidden="true" />
								<div>
									<p className="font-semibold">{t('contact.success')}</p>
									<p>{isRTL ? 'واٹس ایپ آپ کے پیغام کے ساتھ کھلنا چاہیے۔ اگر نہیں، تو براہ کرم دوبارہ کوشش کریں۔' : 'WhatsApp should open with your message. If not, please try again.'}</p>
								</div>
							</div>
						)}
						{submitStatus === 'error' && (
							<div className="panel-in mt-6 flex items-start gap-3 rounded-2xl bg-white p-4 text-crimson-700 ring-1 ring-crimson-600">
								<AlertCircle className="mt-0.5 h-6 w-6 flex-none" aria-hidden="true" />
								<div>
									<p className="font-semibold">{t('contact.error')}</p>
									<p>{isRTL ? 'براہ کرم دوبارہ کوشش کریں یا ہم سے براہ راست رابطہ کریں۔' : 'Please try again or contact us directly.'}</p>
								</div>
							</div>
						)}
					</div>

					<form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
						<div className="sm:col-span-2">
							<label htmlFor="name" className={label}>{t('contact.name')} *</label>
							<input id="name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleInputChange} className="field" placeholder={isRTL ? 'اپنا پورا نام درج کریں' : 'Enter your full name'} />
						</div>
						<div>
							<label htmlFor="email" className={label}>{t('contact.email')} *</label>
							<input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleInputChange} className="field" placeholder={isRTL ? 'اپنا ای میل ایڈریس درج کریں' : 'Enter your email address'} dir={formData.email ? 'ltr' : undefined} />
						</div>
						<div>
							<label htmlFor="phone" className={label}>{t('contact.phone')}</label>
							<input id="phone" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleInputChange} className="field" placeholder={isRTL ? 'اپنا فون نمبر درج کریں' : 'Enter your phone number'} dir={formData.phone ? 'ltr' : undefined} />
						</div>
						<div className="sm:col-span-2">
							<label htmlFor="subject" className={label}>{t('contact.subject')}</label>
							<input id="subject" name="subject" type="text" value={formData.subject} onChange={handleInputChange} className="field" placeholder={isRTL ? 'یہ کس بارے میں ہے؟' : 'What is this regarding?'} />
						</div>
						<div className="sm:col-span-2">
							<label htmlFor="message" className={label}>{t('contact.message')} *</label>
							<textarea id="message" name="message" rows={4} required value={formData.message} onChange={handleInputChange} className="field resize-none" placeholder={isRTL ? 'براہ کرم اپنی انکوائری یا اپائنٹمنٹ کی درخواست بیان کریں...' : 'Please describe your inquiry or appointment request...'} />
						</div>
						<div className="sm:col-span-2">
							<button type="submit" className="btn btn-dark w-full">
								<Send className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
								{t('contact.send')}
							</button>
							<p className="mt-3 text-center text-ink-soft">
								{isRTL ? 'آپ کا پیغام براہ راست ہمارے کلینک کو واٹس ایپ کے ذریعے بھیجا جائے گا۔' : 'Your message will be sent via WhatsApp to our clinic directly.'}
							</p>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
}
