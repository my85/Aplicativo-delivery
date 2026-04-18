interface LogoProps {
  className?: string;
}

export function Logo({ className = "w-56 h-auto" }: LogoProps) {
  return (
    <img
      src="/src/imports/image-6.png"
      alt="Cantinho da Pizza - O seu cantinho de sabor"
      className={className}
    />
  );
}
