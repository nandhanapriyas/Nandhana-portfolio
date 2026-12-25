import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';

export default function CertificateDialog({ certificate, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (certificate && !dialog.open) dialog.showModal();
    if (!certificate && dialog.open) dialog.close();
  }, [certificate]);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-label={certificate?.title}
      className="m-auto w-[min(94vw,1000px)] max-w-none rounded-2xl bg-white p-0 shadow-lift">
      {certificate && (
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h2 className="pt-1.5 text-xl font-semibold sm:text-2xl">{certificate.title}</h2>
            <button type="button" onClick={() => ref.current.close()} aria-label="Close certificate"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-deep hover:bg-line">
              <X size={20} aria-hidden />
            </button>
          </div>
          <img src={certificate.image} alt={`Certificate awarded to Nandhana Priya S: ${certificate.title}`}
            width={certificate.width} height={certificate.height}
            className="mx-auto h-auto max-h-[70vh] w-auto max-w-full rounded-lg border border-line" />
          {certificate.verify && (
            <a href={certificate.verify} target="_blank" rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-deep underline-offset-4 hover:underline">
              Verify on Coursera <ExternalLink size={16} aria-hidden />
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}
