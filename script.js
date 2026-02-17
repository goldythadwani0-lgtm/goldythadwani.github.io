

/* Contact form */

document.getElementById("contactForm")
.addEventListener("submit", async function(e) {

  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  const res = await fetch("/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  document.getElementById("msg").innerText =
    await res.text();
});

/* Load projects */

fetch("/projects")
.then(res=>res.json())
.then(data=>{
 const div=document.getElementById("projects");

 data.forEach(p=>{
  div.innerHTML+=
   `<p><b>${p.title}</b> - ${p.description}</p>`;
 });
});