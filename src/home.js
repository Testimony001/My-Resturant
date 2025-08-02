// import resturantImage from "./Resturant.jpg";

// const image = document.createElement("img");
// image.src = resturantImage;

// document.body.appendChild(image);

// const welcomeMessage = document.createElement("h1");
// welcomeMessage.innerHTML = "";

// document.body.appendChild(welcomeMessage);

// const resturantInfo = document.createElement("p");
// resturantInfo.innerHTML = "";

// document.body.appendChild(resturantInfo);

import resturantImage from "./Resturant.jpg";

export default function Home() {
  const headline = document.createElement("h1");
  const image = document.createElement("img");
  const div = document.createElement("div");
  const content = document.getElementById("content");
  const info = document.createElement("p");

  headline.textContent = "Welcome To Seth Delicacies";
  info.textContent =
    "Seth delicacies was formed January 24, 2024. It's one of the biggest resturants across the whole world, with establishments in Asia, europe and South America. It is a resturant that specializes in all African delicacies. We are also planning on cutting across all other traditions of meals to ensure that every customer is satisfied based of their needs.";
  image.src = resturantImage;
  image.alt = "Resturant";

  div.appendChild(headline);
  div.appendChild(image);
  div.appendChild(info);
  content.appendChild(div);
}
