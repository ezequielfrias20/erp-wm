import Link from "next/link";
import { AuthHeading } from "@/components/auth/auth-heading";
import { isAccessTokenShape } from "@/lib/access-tokens";
import { InviteForm } from "./invite-form";

export const metadata = { title: "Activar cuenta" };

export default async function InvitePage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; token?: string }>;
}) {
  const { email = "", token } = await searchParams;
  // El código del enlace es obligatorio: sin él no hay formulario (ver acceptInvite).
  const hasToken = isAccessTokenShape(token);

  return (
    <>
      <AuthHeading
        title="Activa tu cuenta"
        subtitle={
          hasToken
            ? "Define tu contraseña con el correo de tu invitación."
            : "Abre el enlace que te llegó por correo."
        }
      />
      {hasToken ? (
        <InviteForm initialEmail={email} token={token} />
      ) : (
        <p className="rounded-xl bg-surface-2 px-4 py-3.5 text-center text-[13.5px] leading-relaxed text-text-2">
          Para activar tu cuenta o definir una contraseña nueva, usa el botón del correo que te
          envió un administrador. Si no lo tienes o ya caducó, pídele que te envíe uno nuevo.
        </p>
      )}
      <p className="mt-8 text-center text-[13px] text-text-2">
        ¿Ya tienes cuenta?{" "}
        <Link
          href="/login"
          className="font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4"
        >
          Inicia sesión
        </Link>
      </p>
    </>
  );
}
