export default function Contact() {
  const content = document.getElementById("content");
  const div = document.createElement("div");
  div.innerHTML = `
        <h1> Contact-Us </h1>
        <ul>
            <li>Manager</li>
            <li>(+47) 923-6527-38</li>
            <li>sethdelicacy@outlook.com</li>
        </ul>
        <ul>
        <li>Asst. Manager</li>
        <li>(+47) 471-5552-82</li>
        <li>benjaminS@gmail.com</li>
    </ul>
    `;

  content.appendChild(div);
}
