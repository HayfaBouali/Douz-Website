/*
  main.js — Site touristique Douz
  - Génère les cartes des lieux (6 lieux réels de Douz)
  - Génère les hébergements & restaurants avec filtre
  - Modal "En savoir plus"
  - Validation du formulaire de réservation
  - Navbar scroll effect
*/

// ======= DONNÉES =======

const places = [
  {
    id: 1,
    title: 'Le Grand Erg Oriental',
    img: 'https://static-cms.routard.com/web-routard/uploads/xlarge_douz_tunisie_25595344b2.jpg',
    short: 'Mer de dunes à perte de vue, cœur du Sahara tunisien.',
    long: 'Le Grand Erg Oriental est l\'un des plus grands déserts de dunes au monde. Depuis Douz, des excursions vous emmènent au cœur de ces paysages lunaires. Le coucher du soleil sur les dunes est un moment inoubliable. Accessible à pied, à dos de chameau ou en 4x4.',
    info: 'Ouvert toute l\'année — Meilleure période : oct.–mars',
    icon: '🏜️'
  },
  {
    id: 2,
    title: 'Marché aux Chameaux',
    img: 'https://dynamic-media.tacdn.com/media/photo-o/2e/fe/35/62/caption.jpg?w=1400&h=1000&s=1',
    short: 'Marché traditionnel, rendez-vous des nomades du Sud.',
    long: 'Chaque jeudi matin, le marché hebdomadaire de Douz s\'anime. Des marchands bédouins vendent chameaux, épices, dattes et artisanat. C\'est un plongeon authentique dans la vie nomade du Sahara. Un moment de pure magie culturelle.',
    info: 'Chaque jeudi matin — Centre de Douz',
    icon: '🐪'
  },
  {
    id: 3,
    title: 'Musée du Sahara',
    img: 'https://lp-cms-production.imgix.net/2019-06/9c516d0b0fdaf4332c9142ca780a2ece-douz.jpg',
    short: 'Patrimoine et culture bédouine mis en valeur.',
    long: 'Le Musée du Sahara de Douz retrace l\'histoire des peuples nomades et sédentaires de la région. On y trouve des costumes traditionnels, des objets du quotidien bédouin, des fossiles du désert et une reconstitution d\'une tente nomade. Indispensable avant de partir en excursion.',
    info: 'Ouvert 9h–17h, sf vendredi — Entrée : 5 DT',
    icon: '🏛️'
  },
  {
    id: 4,
    title: 'Lac El Haous',
    img: 'https://www.ramla-voyages.com/wp-content/uploads/2019/07/Ramla_voyages-4.jpg',
    short: 'Lac salé et miroir de sel aux portes du désert.',
    long: 'À quelques kilomètres de Douz, le lac El Haous offre un spectacle saisissant : une étendue de sel blanc qui se confond avec le ciel. Lieu idéal pour la photographie, surtout à l\'aube. Par moments, des flamants roses y font escale lors de leur migration.',
    info: 'Accès libre — 12 km au nord de Douz',
    icon: '🌊'
  },
  {
    id: 5,
    title: 'Palmeraie de Douz',
    img: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/07/01/4a/a6.jpg',
    short: '400 000 palmiers dattiers, oasis verdoyante unique.',
    long: 'La palmeraie de Douz est l\'une des plus grandes de Tunisie avec près de 400 000 palmiers. Elle constitue la principale ressource agricole de la région. Des promenades guidées permettent de découvrir les variétés de dattes (Deglet Nour, Allig...) et de rencontrer les cultivateurs.',
    info: 'Balade libre ou guidée — Toute l\'année',
    icon: '🌴'
  },
  {
    id: 6,
    title: 'Bivouac dans le Désert',
    img: 'https://static1.evcdn.net/cdn-cgi/image/width=3840,height=3072,quality=70,fit=crop/offer/raw/2022/10/25/f94920df-fcb6-4548-9853-f4b84daaa8b8.jpg',
    short: 'Nuit sous les étoiles au cœur du Sahara.',
    long: 'Passer une nuit sous les étoiles dans les dunes du Sahara est une expérience transformatrice. Des opérateurs locaux proposent des bivouacs avec dîner traditionnel, musique bédouine et randonnée au coucher du soleil. La nuit, le ciel étoilé de Douz est exceptionnel loin des lumières.',
    info: 'Sur réservation — Départ de Douz',
    icon: '⭐'
  }
];

const stays = [
  {
    id: 1,
    type: 'hotel',
    name: 'Hôtel Sahara Douz',
    img: 'images/comping.jpg',
    desc: 'Un hôtel confortable au cœur du désert avec vue sur les dunes. Piscine et excursions organisées.',
    price: 'À partir de 120 DT / nuit'
  },
  {
    id: 2,
    type: 'hotel',
    name: 'Hôtel El Mouradi Douz',
    img: 'images/hotel mouradi.jpg',
    desc: 'Hôtel de luxe avec piscine chauffée, spa et excursions sahariennes incluses.',
    price: 'À partir de 180 DT / nuit'
  },
  {
    id: 3,
    type: 'hotel',
    name: 'The Residence Douz',
    img: 'images/Promohotel-tn-The-Residence-Douz-6-1-780x470.jpg',
    desc: 'Maison d\'hôtes avec décoration traditionnelle tunisienne. Accueil chaleureux garanti.',
    price: 'À partir de 90 DT / nuit'
  },
  {
    id: 4,
    type: 'restaurant',
    name: 'Restaurant Les Dunes',
    img: 'https://static-cms.routard.com/web-routard/uploads/xlarge_douz_tunisie_25595344b2.jpg',
    desc: 'Spécialités sahariennes : couscous au mouton, mechoui et dattes fraîches. Vue sur la palmeraie.',
    price: 'Menu à partir de 25 DT'
  },
  {
    id: 5,
    type: 'restaurant',
    name: 'Café Bédouin',
    img: 'https://lp-cms-production.imgix.net/2019-06/9c516d0b0fdaf4332c9142ca780a2ece-douz.jpg',
    desc: 'Thé à la menthe, café arabe et pâtisseries traditionnelles. Atmosphère authentique en plein cœur du souk.',
    price: 'Thé à 2 DT'
  },
  {
    id: 6,
    type: 'restaurant',
    name: 'Chez Mounir',
    img: 'https://dynamic-media.tacdn.com/media/photo-o/2e/fe/35/62/caption.jpg?w=1400&h=1000&s=1',
    desc: 'Restaurant familial réputé pour ses tajines au feu de bois et son pain maison cuit dans le sable.',
    price: 'Plat à partir de 18 DT'
  }
];


// ======= RENDER PLACES =======

function renderPlaces() {
  const container = document.getElementById('placesList');
  if (!container) return;
  container.innerHTML = '';

  places.forEach(p => {
    const card = document.createElement('div');
    card.className = 'place-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      <div class="place-card-body">
        <h5>${p.icon} ${p.title}</h5>
        <p>${p.short}</p>
        <button class="btn-more" onclick="openModal(${p.id})">En savoir plus</button>
      </div>
    `;
    container.appendChild(card);
  });
}


// ======= MODAL =======

function openModal(id) {
  const p = places.find(x => x.id === id);
  if (!p) return;

  document.getElementById('modalTitle').innerText = `${p.icon} ${p.title}`;
  document.getElementById('modalImage').src = p.img;
  document.getElementById('modalImage').alt = p.title;
  document.getElementById('modalDesc').innerText = p.long;
  document.getElementById('modalInfos').innerHTML = `
    <div style="margin-top:12px; padding:10px 16px; background:#f5ede0; border-radius:8px; font-size:0.85rem; color:#6b5c44;">
      📍 ${p.info}
    </div>
  `;

  const myModal = new bootstrap.Modal(document.getElementById('placeModal'));
  myModal.show();
}


// ======= RENDER STAYS =======

function renderStays(filter = 'all') {
  const container = document.getElementById('stayList');
  if (!container) return;
  container.innerHTML = '';

  const filtered = filter === 'all' ? stays : stays.filter(s => s.type === filter);

  filtered.forEach(s => {
    const card = document.createElement('article');
    card.className = 'hotel-card';
    const badgeClass = s.type === 'hotel' ? 'badge-hotel' : 'badge-restaurant';
    const badgeLabel = s.type === 'hotel' ? '🏨 Hôtel' : '🍽️ Restaurant';
    card.innerHTML = `
      <img src="${s.img}" alt="${s.name}" loading="lazy">
      <div class="hotel-card-body">
        <span class="hotel-type-badge ${badgeClass}">${badgeLabel}</span>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <p class="price">${s.price}</p>
        <a href="#reserve" class="btn-reserve-card">Réserver</a>
      </div>
    `;
    container.appendChild(card);
  });
}


// ======= FILTER BUTTONS =======

document.addEventListener('click', function (e) {
  if (e.target.classList.contains('filter-btn')) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    const f = e.target.getAttribute('data-filter');
    renderStays(f);
  }
});


// ======= FORM VALIDATION =======

function validateField(input) {
  const group = input.closest('.form-group');
  if (!input.checkValidity() || (input.required && !input.value.trim())) {
    group.classList.add('has-error');
    input.classList.add('invalid');
    return false;
  } else {
    group.classList.remove('has-error');
    input.classList.remove('invalid');
    return true;
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('reservationForm');
  if (!form) return;

  // Live validation
  form.querySelectorAll('input[required], select[required]').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) validateField(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let valid = true;
    form.querySelectorAll('input[required], select[required]').forEach(input => {
      if (!validateField(input)) valid = false;
    });

    // Check départ > arrivée
    const arrInput = document.getElementById('date_arrivee');
    const depInput = document.getElementById('date_depart');
    if (arrInput.value && depInput.value && depInput.value <= arrInput.value) {
      depInput.closest('.form-group').classList.add('has-error');
      depInput.closest('.form-group').querySelector('.form-error').textContent = 'La date de départ doit être après l\'arrivée';
      valid = false;
    }

    if (!valid) return;

    // Build confirmation
    const name = document.getElementById('name').value;
    const activity = document.getElementById('activity').value;
    const dateArr = document.getElementById('date_arrivee').value;
    const dateDep = document.getElementById('date_depart').value;
    const people = document.getElementById('people').value;
    const children = document.getElementById('children').value;

    const formatDate = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

    document.getElementById('confMessage').innerHTML = `
      Merci <strong>${name}</strong> ! Votre réservation pour
      <strong>${activity}</strong> a bien été enregistrée.<br>
      Du <strong>${formatDate(dateArr)}</strong> au <strong>${formatDate(dateDep)}</strong>
      — ${people} adulte(s), ${children} enfant(s).<br><br>
      Nous vous contacterons très prochainement. 🌴
    `;

    form.classList.add('d-none');
    document.getElementById('confirmation').classList.remove('d-none');
  });
});

function resetForm() {
  const form = document.getElementById('reservationForm');
  form.reset();
  form.querySelectorAll('.has-error').forEach(g => g.classList.remove('has-error'));
  form.querySelectorAll('.invalid').forEach(i => i.classList.remove('invalid'));
  form.classList.remove('d-none');
  document.getElementById('confirmation').classList.add('d-none');
}


// ======= NAVBAR SCROLL EFFECT =======

window.addEventListener('scroll', function () {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  if (window.scrollY > 60) {
    nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.13)';
  } else {
    nav.style.boxShadow = '0 2px 16px rgba(0,0,0,0.07)';
  }
});


// ======= INIT =======

document.addEventListener('DOMContentLoaded', function () {
  renderPlaces();
  renderStays();
});
