const variants = {
  primary: 'bg-deep text-white shadow-card hover:bg-[#6a549f]',
  secondary: 'border border-line bg-white text-ink hover:border-lavender hover:bg-mist',
};

/** Renders a link when given an href, otherwise a button. */
export default function Button({ variant = 'primary', className = '', ...props }) {
  const Tag = props.href ? 'a' : 'button';
  return (
    <Tag
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
