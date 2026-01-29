const b1 = document.getElementById("b1");
const skills = document.getElementById("skills");
const skillsArray = [];
const skillsContainer = document.getElementById("skillsContainer");
const resume = document.getElementById("resume");
const validate = document.getElementById("validate");
const foundDiv = document.getElementById("foundSkills");
const missingDiv = document.getElementById("missingSkills");

b1.addEventListener("click", () => {
  const skill = skills.value.trim();
  if (skill && !skillsArray.includes(skill)) {
    skillsArray.push(skill);
    const badge = document.createElement("span");
    badge.className = "skill-badge";
    badge.textContent = skill;
    skillsContainer.appendChild(badge);
    skills.value = "";
  }
});

validate.addEventListener("click", () => {
    
  if (resume.value) {
    foundDiv.style.display="inline";
    missingDiv.style.display="inline";
    foundDiv.innerHTML = "";
    missingDiv.innerHTML = "";
    const found=document.createElement("h4");
    const missing=document.createElement("h4");
    found.textContent="Found Skills";
    missing.textContent="Missing Skills";
    foundDiv.appendChild(found);
    missingDiv.appendChild(missing);
    let foundCount=0;
    

    let compressedResume = compressString(resume.value);
    skillsArray.forEach(skill => {
    const badge = document.createElement("span");
    badge.textContent = skill;
    badge.classList.add("badge");
    if (compressedResume.toLowerCase().includes(skill.toLowerCase())) {
        foundCount++;
        badge.classList.add("bg-success");
        foundDiv.appendChild(badge);
    } else {
        badge.classList.add("bg-danger");
        missingDiv.appendChild(badge);
      }
    });
       found.textContent=`Found Skills ${foundCount}/${skillsArray.length}`;
       missing.textContent=`Missing Skills ${skillsArray.length-foundCount}/${skillsArray.length}`; 
    
  }
});

function compressString(str) {
  str = str.toLowerCase();
  str = str.trim();
  str = str.replace(/\s+/g, " ");
  str = str.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
  return str;
}
