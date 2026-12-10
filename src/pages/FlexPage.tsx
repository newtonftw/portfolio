export default function FlexPage() {
  return (
    <main className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 py-8 sm:py-12 flex items-center justify-center">
      <div className="w-full overflow-hidden rounded-[20px] sm:rounded-[30px] border border-[#e2dbee] bg-[#f7f7f7] shadow-[0px_20px_50px_0px_rgba(32,24,45,0.08)]">
        <img
          src="/assets/flex-cover.jpg"
          alt="Flex SaaS Dashboard"
          className="w-full h-auto block object-cover"
        />
      </div>
    </main>
  );
}
