const dishes = [
  { name: "Hunza Chicken Karahi", category: "Local Favourite", price: "PKR 1,800", emoji: "🍲", description: "Traditional chicken karahi with fresh herbs and spices." },
  { name: "Chapshuro", category: "Gilgit-Baltistan Special", price: "PKR 650", emoji: "🥟", description: "A traditional meat-filled pastry from the mountains." },
  { name: "Mountain BBQ Platter", category: "Grill", price: "PKR 2,200", emoji: "🍢", description: "A generous platter of freshly grilled specialities." },
  { name: "Apricot Cake", category: "Dessert", price: "PKR 450", emoji: "🍰", description: "A delicious dessert inspired by Hunza apricots." },
  { name: "Local Herbal Tea", category: "Drinks", price: "PKR 250", emoji: "🍵", description: "A warm cup of traditional mountain tea." },
  { name: "Fresh Fruit Juice", category: "Drinks", price: "PKR 350", emoji: "🥤", description: "Fresh seasonal fruit, served chilled." },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#">MOUNTAIN<span>TASTE.</span></a>
        <div className="nav-links">
          <a href="#about">Our Story</a>
          <a href="#menu">Menu</a>
          <a href="#visit">Visit Us</a>
          <a className="nav-cta" href="#reservation">Reserve a Table ↗</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">A TASTE OF THE MOUNTAINS · GILGIT-BALTISTAN</p>
          <h1>Good food.<br /><span>Beautiful moments.</span></h1>
          <p className="hero-description">
            Discover the warmth of mountain hospitality and the authentic
            flavours of Northern Pakistan.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#menu">Explore Our Menu ↗</a>
            <a className="text-btn" href="#about">Discover our story</a>
          </div>
          <div className="hero-note">FRESH INGREDIENTS · LOCAL FLAVOURS · WARM HOSPITALITY</div>
        </div>
        <div className="hero-art" aria-label="Illustration of a mountain meal">
          <div className="sun" />
          <div className="mountain mountain-back" />
          <div className="mountain mountain-front" />
          <div className="food-plate">🍛</div>
          <div className="art-caption">MADE WITH LOVE IN THE NORTH</div>
        </div>
      </section>

      <section className="intro" id="about">
        <p className="eyebrow">WELCOME TO MOUNTAIN TASTE</p>
        <h2>Where local flavours meet <span>mountain hospitality.</span></h2>
        <p>
          Inspired by the food and culture of Gilgit-Baltistan, Mountain Taste
          Café celebrates traditional recipes, fresh ingredients and the joy
          of sharing a meal.
        </p>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MADE FRESH, SERVED WITH LOVE</p>
            <h2>Explore our <span>menu.</span></h2>
          </div>
          <p>Simple ingredients. Authentic flavours.<br />A little taste of the mountains.</p>
        </div>
        <div className="menu-grid">
          {dishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <div className="dish-art">{dish.emoji}</div>
              <div className="dish-info">
                <p className="dish-category">{dish.category}</p>
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
                <strong>{dish.price}</strong>
              </div>
            </article>
          ))}
        </div>
        <p className="menu-disclaimer">Sample menu and prices for this portfolio demonstration.</p>
      </section>

      <section className="reservation" id="reservation">
        <div>
          <p className="eyebrow">YOUR TABLE IS WAITING</p>
          <h2>Make room for<br /><span>something delicious.</span></h2>
          <p>Planning a family dinner or catching up with friends? Get in touch with us.</p>
        </div>
        <a className="primary-btn" href="mailto:hello@example.com?subject=Table%20Reservation">
          Send a Reservation Inquiry ↗
        </a>
      </section>

      <footer id="visit">
        <a className="brand" href="#">MOUNTAIN<span>TASTE.</span></a>
        <p>A fictional restaurant concept created for a DevOps portfolio project.</p>
        <p>Gilgit-Baltistan, Pakistan · Sample business information</p>
        <div className="footer-bottom">
          <span>© 2026 Mountain Taste Café — Demo Project</span>
          <a href="#menu">Back to menu ↑</a>
        </div>
      </footer>
    </main>
  );
}
