const codeDisplay = document.getElementById('code-display');
const cvContainer = document.getElementById('cv-container');
const animationContainer = document.getElementById('animation-container');

function downloadCV() {
    // Obtener la ruta al archivo PDF (asumiendo que está en la misma carpeta que el HTML)
    const pdfUrl = './willinton-morales-cv.pdf';
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'Willinton_Morales_CV.pdf'; // Puedes personalizar el nombre del archivo
    link.click();
    link.remove();
}

const htmlCode = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Currículum Vitae</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="animation-container">
        <pre id="code-display"></pre>
    </div>
    <div id="cv-container" class="hidden">
        <header>
            <h1>Willinton Morales Bohorquez</h1>
            <p>ARTIFICAL INTELLIGENCE MSC | ELECTRONIC ENGINEER | DATA ANALYST | IA & FULL STACK DEVELOPER</p>
        </header>
        <section id="experience">
            <h2>Experience</h2>
            <article>
                <h3>Data Analyst</h3>
                <p>Instituto Nacional de Vías - INVIAS | August 2024 - Present</p>
            </article>
            <article>
                <h3>SemiSenior Developer</h3>
                <p>Annar Health Technology | September 2022 – July 2024</p>
            </article>
			<article>
                <h3>Specialist Developer</h3>
                <p>Monolegal SAS | September 2020 – August 2022</p>
            </article>
        </section>
        <section id="education">
            <h2>Education/h2>
            <article>
                <h3>Artificial Intelligence Msc</h3>
                <p>Sergio Arboleda University | January 2022 – December 2024</p>
            </article>
            <article>
                <h3>Electronic Engineer,</h3>
                <p>Francisco de Paula Santander University | June 2007 – January 2014</p>
            </article>
        </section>
        <section id="skills">
            <h2>Skills</h2>
            <ul>
                <li>Python</li>
                <li>C#</li>
                <li>Angular</li>
				<li>Hugginface Transformers</li>
				<li>SciKit-Learn</li>
				<li>Scrum</li>
            </ul>
        </section>
        <section id="contact">
            <h2>Contact</h2>
            <p>Email: willinton_morales@hotmail.com</p>
            <p>Teléfono: +57 3115245663</p>
            <p>LinkedIn: tu perfil de LinkedIn</p>
        </section>
    </div>
    <script src="script.js"></script>
</body>
</html>
`;

let charIndex = 0;

function typeWriter() {
    if (charIndex < htmlCode.length) {
        codeDisplay.textContent += htmlCode.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 1); // Velocidad de escritura
    } else {
        setTimeout(() => {
            animationContainer.style.display = 'none';
            cvContainer.classList.remove('hidden');
        }, 200); // Tiempo antes de mostrar el CV
    }
}

typeWriter();
