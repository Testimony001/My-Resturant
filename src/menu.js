export default function Menu() {
  const content = document.getElementById("content");
  const div = document.createElement("div");
  div.innerHTML = `
    <h1 Menu </h1>
    <ul>
        <li>Pepper Soup - $8.99</li>
        <li>ChickWiz - $12.99</li>
        <li>McDonalds - $6.99</li>
        <li>Nandos - $19.99</li>
        <li>Beans on Toast - $4.99</li>
    </ul>
  `;

  content.appendChild(div);
}
