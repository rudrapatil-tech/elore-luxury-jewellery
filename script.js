
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

:root {
  --pearl: #f8f5f2;
  --white: #fffdfb;
  --lavender: #e9e1eb;
  --lilac: #d9c9df;
  --gold: #b89a69;
  --gold-light: #d8c39e;
  --plum: #39283b;
  --ink: #29232a;
  --muted: #847982;
  --line: rgba(57,40,59,.13);
  --serif: 'Cormorant Garamond', Georgia, serif;
  --sans: 'DM Sans', sans-serif;
  --ease: cubic-bezier(.22,.61,.36,1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 85px;
}

body {
  background: var(--pearl);
  color: var(--ink);
  font-family: var(--sans);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

body.menu-open {
  overflow: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button, input {
  font: inherit;
}

button {
  cursor: pointer;
}

img {
  display: block;
  width: 100%;
  object-fit: cover;
}

::selection {
  background: var(--plum);
  color: white;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
  white-space: nowrap;
  border: 0;
}

/* LOADER */

.loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--pearl);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: opacity .8s ease, visibility .8s ease;
}

.loader.hidden {
  opacity: 0;
  visibility: hidden;
}

.loader-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-family: var(--serif);
  font-size: 26px;
  letter-spacing: 7px;
  color: var(--plum);
  animation: logoEnter 1s var(--ease) both;
}

.loader-symbol {
  width: 55px;
  height: 55px;
  border: 1px solid var(--gold);
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 34px;
  font-style: italic;
  letter-spacing: 0;
}

.loader-brand small {
  font: 9px var(--sans);
  letter-spacing: 3px;
  color: var(--gold);
}

.loader-line {
  width: 110px;
  height: 1px;
  background: #e1d9d5;
  margin-top: 35px;
  overflow: hidden;
}

.loader-line span {
  display: block;
  height: 100%;
  width: 100%;
  background: var(--gold);
  transform: translateX(-100%);
  animation: loadLine 1.5s ease forwards;
}

@keyframes loadLine {
  to { transform: translateX(0); }
}

@keyframes logoEnter {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
}

/* CUSTOM CURSOR */

.cursor-dot,
.cursor-outline {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 10000;
  border-radius: 50%;
  transform: translate(-50%,-50%);
}

.cursor-dot {
  width: 5px;
  height: 5px;
  background: var(--gold);
}

.cursor-outline {
  width: 34px;
  height: 34px;
  border: 1px solid rgba(184,154,105,.7);
  transition: width .3s, height .3s, background .3s;
}

.cursor-outline.hovered {
  width: 52px;
  height: 52px;
  background: rgba(184,154,105,.12);
}

@media (hover: none), (pointer: coarse) {
  .cursor-dot, .cursor-outline { display: none; }
}

/* HEADER */

.header {
  position: fixed;
  z-index: 1000;
  width: 100%;
  top: 0;
  left: 0;
  height: 88px;
  padding: 0 6.5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: white;
  transition: background .4s, height .4s, color .4s, box-shadow .4s;
}

.header.scrolled {
  height: 72px;
  background: rgba(248,245,242,.96);
  backdrop-filter: blur(16px);
  color: var(--plum);
  box-shadow: 0 5px 25px rgba(50,35,45,.06);
}

.logo {
  display: flex;
  align-items: center;
  gap: 11px;
  color: inherit;
}

.logo-mark {
  width: 35px;
  height: 35px;
  border: 1px solid var(--gold);
  border-radius: 50%;
  display: grid;
  place-items: center;
  font: italic 26px var(--serif);
  color: var(--gold-light);
}

.header.scrolled .logo-mark {
  color: var(--gold);
}

.logo-text {
  font: 600 20px var(--serif);
  letter-spacing: 5px;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 34px;
}

.desktop-nav a {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 1.4px;
  position: relative;
  padding: 10px 0;
}

.desktop-nav a::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--gold);
  transition: width .35s var(--ease);
}

.desktop-nav a:hover::after {
  width: 100%;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 19px;
}

.nav-actions a,
.menu-toggle {
  display: grid;
  place-items: center;
  color: inherit;
}

.nav-actions svg {
  width: 17px;
  height: 17px;
  stroke-width: 1.5;
  transition: transform .3s;
}

.nav-actions a:hover svg {
  transform: translateY(-3px);
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  color: inherit;
}

/* MOBILE MENU */

.mobile-menu {
  position: fixed;
  z-index: 1500;
  inset: 0;
  background: var(--plum);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
  transform: translateY(-105%);
  transition: transform .65s var(--ease);
}

.mobile-menu.open {
  transform: translateY(0);
}

.mobile-menu > a {
  font: 38px var(--serif);
  transition: color .3s;
}

.mobile-menu > a:hover {
  color: var(--gold-light);
}

.mobile-menu p {
  margin-top: 25px;
  color: var(--gold-light);
  font-size: 10px;
  letter-spacing: 3px;
}

.mobile-close {
  position: absolute;
  top: 30px;
  right: 28px;
  border: none;
  background: none;
  color: white;
}

.mobile-close svg {
  width: 25px;
  height: 25px;
}

/* HERO */

.hero {
  position: relative;
  height: min(850px, 100svh);
  min-height: 680px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #392d35;
  color: white;
}

.hero-image {
  position: absolute;
  inset: 0;
  background-image: url('https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=2200&q=90');
  background-position: center 43%;
  background-size: cover;
  transform: scale(1.08);
  animation: heroZoom 2.2s var(--ease) forwards;
}

@keyframes heroZoom {
  to { transform: scale(1); }
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(30,21,30,.82) 0%, rgba(30,21,30,.55) 48%, rgba(30,21,30,.05) 100%),
    linear-gradient(0deg, rgba(30,21,30,.3), transparent 35%);
}

.hero-content {
  position: relative;
  z-index: 2;
  width: min(650px, 80%);
  margin-left: 11%;
  padding-top: 30px;
  animation: heroText 1.1s .4s var(--ease) both;
}

@keyframes heroText {
  from { opacity: 0; transform: translateY(35px); }
  to { opacity: 1; transform: translateY(0); }
}

.eyebrow {
  display: inline-block;
  color: var(--gold);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 3px;
}

.hero-eyebrow {
  color: var(--gold-light);
  margin-bottom: 25px;
}

.hero h1 {
  font: 400 clamp(60px, 7.3vw, 105px)/.96 var(--serif);
  letter-spacing: -2px;
}

.hero h1 em,
.section-heading h2 em,
.story-content h2 em,
.center-heading h2 em,
.editorial-content h2 em,
.newsletter-section h2 em {
  color: var(--gold-light);
  font-weight: 400;
}

.hero-content > p {
  max-width: 390px;
  margin-top: 28px;
  color: rgba(255,255,255,.78);
  font-size: 12px;
  line-height: 2;
  font-weight: 300;
}

.hero-buttons {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 36px;
  flex-wrap: wrap;
}

.button {
  min-height: 49px;
  padding: 0 24px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.5px;
  transition: background .35s, color .35s, transform .35s, border-color .35s;
}

.button:hover {
  transform: translateY(-4px);
}

.button-gold {
  background: var(--gold);
  color: white;
  border: 1px solid var(--gold);
}

.button-gold:hover {
  background: #9c7b4c;
  border-color: #9c7b4c;
}

.button-outline {
  border: 1px solid rgba(255,255,255,.5);
  color: white;
}

.button-outline:hover {
  background: white;
  color: var(--plum);
}

.button-dark {
  background: var(--plum);
  color: white;
  margin-top: 25px;
}

.button-dark:hover {
  background: var(--gold);
}

.hero-decoration {
  position: absolute;
  border: 1px solid rgba(215,192,153,.4);
  border-radius: 50%;
  pointer-events: none;
}

.hero-decoration-one {
  width: 300px;
  height: 300px;
  right: 13%;
  top: 19%;
  animation: float 8s ease-in-out infinite;
}

.hero-decoration-two {
  width: 340px;
  height: 340px;
  right: 11.5%;
  top: 16.5%;
  opacity: .3;
  animation: float 8s ease-in-out infinite reverse;
}

@keyframes float {
  0%,100% { transform: translateY(0) rotate(0); }
  50% { transform: translateY(-15px) rotate(8deg); }
}

.hero-side-note {
  position: absolute;
  right: 35px;
  top: 48%;
  writing-mode: vertical-rl;
  font-size: 8px;
  letter-spacing: 3px;
  color: rgba(255,255,255,.75);
}

.hero-bottom {
  position: absolute;
  bottom: 32px;
  left: 6.5%;
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 8px;
  letter-spacing: 2px;
  color: rgba(255,255,255,.8);
}

.hero-scroll {
  height: 1px;
  width: 65px;
  background: rgba(255,255,255,.35);
  overflow: hidden;
}

.hero-scroll span {
  display: block;
  height: 100%;
  width: 35%;
  background: var(--gold-light);
  animation: scrollLine 2s infinite;
}

@keyframes scrollLine {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(300%); }
}

.hero-index {
  position: absolute;
  right: 6.5%;
  bottom: 32px;
  font: 13px var(--serif);
  color: var(--gold-light);
}

/* INTRO STRIP */

.intro-strip {
  min-height: 80px;
  background: var(--plum);
  color: var(--gold-light);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(15px,4vw,65px);
  flex-wrap: wrap;
  padding: 18px;
  font-size: 9px;
  letter-spacing: 2px;
}

.intro-star {
  font-size: 16px;
}

/* GENERAL SECTION */

.section {
  padding: 115px 8%;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 55px;
  gap: 30px;
}

.section-heading h2,
.center-heading h2 {
  font: 400 clamp(42px,5vw,66px)/1.05 var(--serif);
  color: var(--plum);
  margin-top: 15px;
}

.section-heading h2 em,
.center-heading h2 em {
  color: var(--gold);
}

.section-heading > p,
.center-heading > p {
  font-size: 11px;
  line-height: 2;
  color: var(--muted);
}

.text-link {
  font-size: 9px;
  letter-spacing: 1.5px;
  color: var(--plum);
  border-bottom: 1px solid var(--gold);
  padding-bottom: 8px;
  transition: color .3s;
}

.text-link:hover {
  color: var(--gold);
}

/* COLLECTIONS */

.collections-section {
  background: var(--pearl);
}

.collection-grid {
  display: grid;
  grid-template-columns: 1.12fr .88fr 1fr;
  grid-template-rows: 300px 300px;
  gap: 18px;
}

.collection-card {
  position: relative;
  overflow: hidden;
  background: var(--lavender);
  min-height: 250px;
  color: white;
}

.collection-tall {
  grid-row: span 2;
}

.collection-wide {
  grid-column: span 2;
}

.collection-card img {
  height: 100%;
  position: absolute;
  inset: 0;
  transition: transform 1s var(--ease), filter .6s;
}

.collection-card:hover img {
  transform: scale(1.09);
}

.collection-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(30,20,30,.75), transparent 70%);
}

.collection-number {
  position: absolute;
  top: 20px;
  left: 22px;
  z-index: 2;
  font: italic 19px var(--serif);
  color: white;
}

.collection-info {
  position: absolute;
  bottom: 25px;
  left: 25px;
  z-index: 2;
}

.collection-info > span:first-child {
  font-size: 8px;
  letter-spacing: 2px;
  color: var(--gold-light);
}

.collection-info h3 {
  font: 500 34px var(--serif);
  margin: 7px 0 14px;
}

.collection-link {
  font-size: 8px;
  letter-spacing: 1.5px;
  opacity: .85;
  display: inline-block;
  transition: letter-spacing .3s;
}

.collection-card:hover .collection-link {
  letter-spacing: 2.5px;
}

/* PRODUCTS */

.bestseller-section {
  background: #f1ebf0;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 42px 22px;
}

.product-image {
  height: 350px;
  position: relative;
  overflow: hidden;
  background: #e5dce3;
}

.product-image img {
  height: 100%;
  transition: transform .8s var(--ease), filter .5s;
}

.product-card:hover .product-image img {
  transform: scale(1.075);
}

.product-tag {
  position: absolute;
  top: 16px;
  left: 16px;
  background: rgba(255,253,251,.92);
  color: var(--plum);
  padding: 8px 11px;
  font-size: 7px;
  letter-spacing: 1.2px;
}

.wishlist {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(255,253,251,.9);
  color: var(--plum);
  transition: background .3s, color .3s, transform .3s;
}

.wishlist svg {
  width: 16px;
  stroke-width: 1.5;
}

.wishlist:hover,
.wishlist.active {
  background: var(--plum);
  color: white;
  transform: scale(1.08);
}

.wishlist.active svg {
  fill: white;
}

.discover-piece {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(57,40,59,.94);
  color: white;
  text-align: center;
  padding: 16px;
  font-size: 8px;
  letter-spacing: 2px;
  transform: translateY(101%);
  transition: transform .4s var(--ease);
}

.product-card:hover .discover-piece,
.product-card:focus-within .discover-piece {
  transform: translateY(0);
}

.product-info {
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 10px;
  padding: 18px 2px;
}

.product-info h3 {
  font: 500 23px var(--serif);
  color: var(--plum);
}

.product-info p {
  font-size: 9px;
  color: var(--muted);
  margin-top: 6px;
}

.price {
  font-size: 10px;
  color: var(--gold);
  white-space: nowrap;
  padding-top: 6px;
}

/* STORY */

.story-section {
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  min-height: 680px;
  background: var(--white);
}

.story-image {
  position: relative;
  overflow: hidden;
  min-height: 600px;
}

.story-image img {
  height: 100%;
  position: absolute;
  inset: 0;
  transition: transform 1s var(--ease);
}

.story-image:hover img {
  transform: scale(1.04);
}

.story-image-caption {
  position: absolute;
  bottom: 25px;
  left: 30px;
  font-size: 8px;
  color: white;
  letter-spacing: 2px;
}

.story-content {
  padding: 100px 12%;
  align-self: center;
}

.story-content h2 {
  font: 400 clamp(45px,4.7vw,66px)/1.03 var(--serif);
  color: var(--plum);
  margin: 22px 0;
}

.story-content h2 em {
  color: var(--gold);
}

.gold-line {
  width: 55px;
  height: 1px;
  background: var(--gold);
  margin: 28px 0;
}

.story-content > p {
  font-size: 11px;
  color: var(--muted);
  line-height: 2.2;
  margin-bottom: 16px;
}

.story-signature {
  margin-top: 40px;
  font: italic 24px var(--serif);
  color: var(--gold);
}

.story-signature span {
  display: block;
  font: 8px var(--sans);
  letter-spacing: 2px;
  margin-top: 7px;
  color: var(--muted);
}

/* CRAFTSMANSHIP */

.craft-section {
  background: #f1eaf1;
}

.center-heading {
  text-align: center;
  margin-bottom: 65px;
}

.center-heading > p {
  margin-top: 17px;
}

.craft-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 18px;
}

.craft-card {
  position: relative;
  min-height: 330px;
  padding: 42px 34px;
  background: rgba(255,253,251,.65);
  border: 1px solid rgba(57,40,59,.08);
  overflow: hidden;
  transition: transform .4s, background .4s;
}

.craft-card:hover {
  transform: translateY(-9px);
  background: white;
}

.craft-icon {
  width: 54px;
  height: 54px;
  border: 1px solid var(--gold);
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--gold);
  margin-bottom: 35px;
  transition: background .3s, color .3s, transform .3s;
}

.craft-card:hover .craft-icon {
  background: var(--gold);
  color: white;
  transform: rotate(12deg);
}

.craft-icon svg {
  width: 23px;
  stroke-width: 1.3;
}

.craft-card > span {
  font-size: 8px;
  letter-spacing: 2px;
  color: var(--gold);
}

.craft-card h3 {
  font: 500 34px/1.05 var(--serif);
  margin: 13px 0;
  color: var(--plum);
}

.craft-card p {
  max-width: 260px;
  font-size: 10px;
  color: var(--muted);
  line-height: 2;
}

.craft-decoration {
  position: absolute;
  bottom: -25px;
  right: 15px;
  font-size: 110px;
  color: rgba(184,154,105,.09);
}

/* EDITORIAL BANNER */

.editorial-banner {
  position: relative;
  height: 530px;
  overflow: hidden;
  display: grid;
  place-items: center;
  color: white;
  text-align: center;
}

.editorial-banner > img {
  position: absolute;
  inset: 0;
  height: 100%;
  object-position: center 48%;
}

.editorial-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(36,24,36,.43),rgba(36,24,36,.68));
}

.editorial-content {
  position: relative;
  z-index: 2;
  padding: 25px;
}

.editorial-content .eyebrow {
  color: var(--gold-light);
}

.editorial-content h2 {
  font: 400 clamp(55px,7vw,88px)/1 var(--serif);
  margin: 25px 0 35px;
}

.editorial-content h2 em {
  color: var(--gold-light);
}

.editorial-content .button {
  margin: auto;
}

/* TESTIMONIALS */

.testimonials-section {
  background: var(--pearl);
}

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 18px;
}

.testimonial-card {
  padding: 37px 30px;
  background: white;
  border: 1px solid var(--line);
  transition: transform .4s, box-shadow .4s;
}

.testimonial-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(57,40,59,.07);
}

.testimonial-featured {
  background: var(--plum);
  color: white;
}

.stars {
  color: var(--gold);
  letter-spacing: 4px;
  font-size: 12px;
  margin-bottom: 25px;
}

.testimonial-card > p {
  min-height: 100px;
  font: 400 22px/1.35 var(--serif);
  color: var(--plum);
}

.testimonial-featured > p {
  color: white;
}

.reviewer {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-top: 28px;
}

.reviewer > span {
  width: 38px;
  height: 38px;
  border: 1px solid var(--gold);
  display: grid;
  place-items: center;
  border-radius: 50%;
  font: 15px var(--serif);
  color: var(--gold);
}

.reviewer h4 {
  font-size: 10px;
  font-weight: 500;
}

.reviewer small {
  display: block;
  margin-top: 5px;
  font-size: 7px;
  letter-spacing: 1.1px;
  color: var(--muted);
}

.testimonial-featured .reviewer h4 {
  color: white;
}

.testimonial-featured .reviewer small {
  color: var(--gold-light);
}

.fictional-note {
  text-align: center;
  color: var(--muted);
  font-size: 9px;
  margin-top: 28px;
}

/* NEWSLETTER */

.newsletter-section {
  position: relative;
  padding: 100px 20px;
  text-align: center;
  background: var(--lavender);
  overflow: hidden;
}

.newsletter-section h2 {
  font: 400 clamp(48px,6vw,75px)/.98 var(--serif);
  color: var(--plum);
  margin: 20px 0;
}

.newsletter-section h2 em {
  color: var(--gold);
}

.newsletter-section > p {
  font-size: 11px;
  color: var(--muted);
  margin-bottom: 30px;
}

.newsletter-form {
  max-width: 460px;
  margin: auto;
  display: flex;
  border-bottom: 1px solid rgba(57,40,59,.5);
}

.newsletter-form input {
  flex: 1;
  min-width: 0;
  padding: 16px 5px;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--plum);
  font-size: 11px;
}

.newsletter-form input::placeholder {
  color: #877b89;
}

.newsletter-form button {
  border: none;
  background: none;
  color: var(--plum);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.3px;
  padding: 0 8px;
  transition: color .3s;
}

.newsletter-form button:hover {
  color: var(--gold);
}

.newsletter-section > small {
  display: block;
  font-size: 7px;
  letter-spacing: 1.5px;
  color: var(--muted);
  margin-top: 22px;
}

.newsletter-decoration {
  position: absolute;
  top: 25px;
  right: 10%;
  color: rgba(184,154,105,.3);
  font-size: 100px;
}

/* FOOTER */

