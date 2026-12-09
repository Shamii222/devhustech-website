import { useEffect, useState } from 'react';

// Phones/tablets: mailto opens the mail app. Desktop: opens Gmail compose in a new tab with the address filled in.
const isTouchDevice = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent));

export function emailHref(email, subject = '', touch = isTouchDevice()) {
  if (touch) return `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  const q = new URLSearchParams({ view: 'cm', fs: '1', to: email });
  if (subject) q.set('su', subject);
  return `https://mail.google.com/mail/?${q.toString()}`;
}

export default function EmailLink({ email, subject = '', children, ...rest }) {
  const [touch, setTouch] = useState(true); // server/first render: plain mailto
  useEffect(() => setTouch(isTouchDevice()), []);
  const external = !touch;
  return (
    <a href={emailHref(email, subject, touch)} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {children ?? email}
    </a>
  );
}
