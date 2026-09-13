import { User } from "@/services/auth.service";

interface WelcomeCardProps {
  user: User | null;
}

export default function WelcomeCard({
  user,
}: WelcomeCardProps) {
  return (
    <section className="rounded-3xl bg-[#29251f] px-7 py-9 text-white sm:px-10">
      <p className="text-sm text-[#d8b98f]">
        Welcome back
      </p>

      <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
        {user?.name}
      </h2>

      <p className="mt-4 max-w-2xl leading-7 text-[#c8c0b5]">
        Take a moment to understand where you are,
        reflect on your day, and find guidance for your
        next step.
      </p>
    </section>
  );
}