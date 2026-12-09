// Placeholder cards shown while services and prices load from the server.
export default function ServiceSkeleton({ count = 3, tall = false }) {
  return Array.from({ length: count }, (_, i) => (
    <div key={i} className={`card p-7 sm:p-8 ${tall ? 'min-h-[420px]' : 'min-h-[260px]'}`} aria-hidden="true">
      <div className="skel w-11 h-11 rounded-xl" />
      <div className="skel h-6 w-2/3 mt-8 rounded-md" />
      <div className="skel h-4 w-full mt-4 rounded-md" />
      <div className="skel h-4 w-4/5 mt-2 rounded-md" />
      <div className="skel h-9 w-1/2 mt-8 rounded-md" />
    </div>
  ));
}
