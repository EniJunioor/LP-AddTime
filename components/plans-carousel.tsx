// components/plans-carousel.tsx
export function PlansCarousel() {
  const plans = [
    { name: "Plano Básico", price: "R$ 19,90" },
    { name: "Plano Pro", price: "R$ 49,90" },
    { name: "Plano Empresa", price: "R$ 99,90" },
  ];

  return (
    // Este container só será visível em telas menores que 'md' (768px)
    <div className="md:hidden w-full max-w-full overflow-hidden">
      <h2 className="text-xl font-bold text-center mb-4">Nossos Planos</h2>
      {/* Container do carrossel com scroll horizontal */}
      <div className="flex overflow-x-auto snap-x snap-mandatory space-x-4 pb-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="snap-center flex-shrink-0 w-3/4 bg-foreground/5 dark:bg-background/5 p-6 rounded-lg"
          >
            <h3 className="font-bold text-lg">{plan.name}</h3>
            <p className="text-2xl font-bold my-2">{plan.price}</p>
            <button className="w-full bg-foreground text-background rounded-full py-2 mt-2">
              Selecionar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
