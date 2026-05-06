const API ="https://furniturebackend-j767.onrender.com";


async function loadProducts(category) {

  try {

    const res = await fetch(API + "/products/" + category);

    const data = await res.json();

    const productsContainer =
      document.getElementById("products");

    productsContainer.innerHTML = "";

    data.forEach((p, index) => {

      const reverseClass =
        index % 2 ? "reverse" : "";

      const imageAnimation =
        index % 2 ? "slide-right" : "slide-left";

      const textAnimation =
        index % 2 ? "slide-left" : "slide-right";

      productsContainer.innerHTML += `

        <div class="product-item ${reverseClass}">

          <!-- IMAGE -->
          <div class="product-image-box"
               data-aos="${imageAnimation}">

            <img src="${p.image}"
                 alt="${p.name}">

          </div>

          <!-- DETAILS -->
          <div class="product-details"
               data-aos="${textAnimation}">

            <p class="product-category-small">

              ${p.collectionName}

            </p>

            <h3>

              ${p.name}

            </h3>

            <p class="description">

              ${p.description}

            </p>

            <p class="price-tag">

              Starting from ₹ ${p.price}

            </p>

            <a href="https://wa.me/918555911417?text=I'm interested in ${p.name}"
               class="whatsapp-btn btn-filled"
               target="_blank">

               <i class="fab fa-whatsapp"></i>

               Buy Now

            </a>

          </div>

        </div>

      `;
    });
AOS.init({
  duration: 1200,
  once: true
});

AOS.refreshHard();

  } catch (err) {

    console.log(err);
  }
}