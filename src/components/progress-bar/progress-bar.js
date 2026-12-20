'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import NProgress from 'nprogress';
import StyledProgressBar from './styles';

// ----------------------------------------------------------------------
// Хуудас хооронд шилжих үеийн дээд талын нимгэн мөр.
//
// 2026-12-20 засвар: хуучин хувилбар useEffect-ийг хамааралгүй ажиллуулж байсан тул
// дахин зурагдах бүрт шинэ MutationObserver, шинэ click сонсогч, history.pushState-ийн
// дээр шинэ Proxy нэмэгдэж, удаан ажиллах тусам сайт гацдаг байсан. Мөн #register
// зэрэг хуудас доторх холбоос, шинэ таб, утас/имэйл холбоос дээр мөр эхлээд хэзээ ч
// дуусдаггүй байсан. Одоо нэг л сонсогчтой, зөвхөн өөр хуудас руу шилжихэд эхэлж,
// зам солигдоход (эсвэл 8 секундийн дараа) заавал дуусна.

export default function ProgressBar() {
  const pathname = usePathname();

  useEffect(() => {
    NProgress.configure({ showSpinner: false, trickleSpeed: 120 });

    let timer;
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return; // гадаад сайт, mailto:, tel:
      if (url.pathname === window.location.pathname && url.search === window.location.search) return; // зөвхөн #хэсэг

      NProgress.start();
      clearTimeout(timer);
      timer = setTimeout(() => NProgress.done(), 8000);
    };

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      clearTimeout(timer);
      NProgress.done();
    };
  }, []);

  // Шинэ хуудас ачаалагдсан: мөрийг дуусгана.
  useEffect(() => {
    NProgress.done();
  }, [pathname]);

  return <StyledProgressBar />;
}
