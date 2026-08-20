export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3 text-navy-600">
      <div className="h-8 w-8 rounded-full border-2 border-navy-900/20 border-t-navy-900 animate-spin" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
