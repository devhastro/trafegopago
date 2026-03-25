const meusResultados = [
  {
    titulo: "E-commerce de Moda",
    periodo: "90 dias",
    investimento: "R$ 24.000",
    retorno: "R$ 136.800",
    destaque: "ROAS 5,7x"
  },
  {
    titulo: "Clínica Odontológica",
    periodo: "60 dias",
    investimento: "R$ 8.500",
    retorno: "312 leads qualificados",
    destaque: "CPL -42%"
  },
  {
    titulo: "Infoproduto",
    periodo: "45 dias",
    investimento: "R$ 12.300",
    retorno: "R$ 71.200",
    destaque: "CPA -33%"
  }
];

function renderizarResultados() {
  const grid = document.getElementById("results-grid");
  if (!grid) return;

  grid.innerHTML = meusResultados
    .map(
      (item) => `
        <article class="glass-card">
          <h3>${item.titulo}</h3>
          <p><strong>Período:</strong> ${item.periodo}</p>
          <p><strong>Investimento:</strong> ${item.investimento}</p>
          <p><strong>Retorno:</strong> ${item.retorno}</p>
          <p class="eyebrow">${item.destaque}</p>
        </article>
      `
    )
    .join("");
}

function revelarSecoes() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elements.forEach((el) => observer.observe(el));
}

function animateCounters() {
  const counters = document.querySelectorAll(".counter");
  let hasStarted = false;

  const startAnimation = () => {
    if (hasStarted) return;
    hasStarted = true;

    counters.forEach((counter) => {
      const target = Number(counter.getAttribute("data-target"));
      const decimal = target % 1 !== 0;
      const duration = 1450;
      const steps = 50;
      const increment = target / steps;
      let current = 0;
      let iteration = 0;

      const interval = setInterval(() => {
        iteration += 1;
        current += increment;

        if (iteration >= steps) {
          counter.textContent = decimal ? target.toFixed(1) : Math.round(target).toString();
          clearInterval(interval);
          return;
        }

        counter.textContent = decimal ? current.toFixed(1) : Math.round(current).toString();
      }, duration / steps);
    });
  };

  const hero = document.querySelector(".hero");
  if (!hero) return;

  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startAnimation();
          heroObserver.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  );

  heroObserver.observe(hero);
}

function efeitoParallaxSuave() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  hero.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    hero.style.transform = `translate(${x}px, ${y}px)`;
  });

  hero.addEventListener("mouseleave", () => {
    hero.style.transform = "translate(0, 0)";
  });
}

renderizarResultados();
revelarSecoes();
animateCounters();
efeitoParallaxSuave();


