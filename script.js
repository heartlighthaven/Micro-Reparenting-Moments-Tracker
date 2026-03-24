const todayDate = document.getElementById("todayDate");
const noticeText = document.getElementById("noticeText");
const needText = document.getElementById("needText");
const responseText = document.getElementById("responseText");
const feelingText = document.getElementById("feelingText");

const momentContent = document.getElementById("momentContent");
const reminderText = document.getElementById("reminderText");

const fillExampleBtn = document.getElementById("fillExampleBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const exampleEntry = {
  notice: "I noticed my younger self when I felt anxious after someone took a long time to reply.",
  need: "They needed reassurance, softness, and a reminder that uncertainty does not mean abandonment.",
  response: "I paused, took a few breaths, and reminded myself that I did not need to spiral or chase for reassurance.",
  feeling: "It felt calming. I still felt tender, but I also felt more present and less alone with myself."
};

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getReminder() {
  const responseValue = responseText.value.trim().toLowerCase();
  const feelingValue = feelingText.value.trim().toLowerCase();
  const needValue = needText.value.trim().toLowerCase();

  if (responseValue.includes("pause") || responseValue.includes("breathe")) {
    return "Pausing is a powerful form of reparenting.";
  }

  if (responseValue.includes("boundary") || responseValue.includes("no")) {
    return "Protecting yourself with care is still care.";
  }

  if (needValue.includes("reassurance") || needValue.includes("comfort")) {
    return "Offering comfort to yourself is a corrective experience.";
  }

  if (needValue.includes("permission")) {
    return "Giving yourself permission builds safety over time.";
  }

  if (feelingValue.includes("calm") || feelingValue.includes("present") || feelingValue.includes("safe")) {
    return "Your nervous system notices each small moment of safety.";
  }

  return "Small moments of safety count.";
}

function renderMoment() {
  const noticeValue = noticeText.value.trim() || exampleEntry.notice;
  const needValue = needText.value.trim() || exampleEntry.need;
  const responseValue = responseText.value.trim() || exampleEntry.response;
  const feelingValue = feelingText.value.trim() || exampleEntry.feeling;

  momentContent.innerHTML = `
    <p><strong>When I noticed my younger self:</strong> ${escapeHtml(noticeValue)}</p>
    <p><strong>What they needed:</strong> ${escapeHtml(needValue)}</p>
    <p><strong>How I responded differently:</strong> ${escapeHtml(responseValue)}</p>
    <p><strong>What that felt like:</strong> ${escapeHtml(feelingValue)}</p>
  `;

  reminderText.textContent = getReminder();
}

function fillExample() {
  noticeText.value = exampleEntry.notice;
  needText.value = exampleEntry.need;
  responseText.value = exampleEntry.response;
  feelingText.value = exampleEntry.feeling;
  renderMoment();
}

function clearEntry() {
  noticeText.value = "";
  needText.value = "";
  responseText.value = "";
  feelingText.value = "";
  renderMoment();
}

async function copyEntry() {
  const text = `
Micro-Reparenting Moments Tracker

Date:
${todayDate.textContent}

When did I notice my younger self today?
${noticeText.value.trim() || exampleEntry.notice}

What did they need in that moment?
${needText.value.trim() || exampleEntry.need}

How did I respond differently?
${responseText.value.trim() || exampleEntry.response}

What did that feel like?
${feelingText.value.trim() || exampleEntry.feeling}

Today’s reminder:
${getReminder()}
  `.trim();

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied";
  } catch (error) {
    copyBtn.textContent = "Copy failed";
  }

  setTimeout(() => {
    copyBtn.textContent = "Copy today’s entry";
  }, 1500);
}

[noticeText, needText, responseText, feelingText].forEach((field) => {
  field.addEventListener("input", renderMoment);
});

fillExampleBtn.addEventListener("click", fillExample);
clearBtn.addEventListener("click", clearEntry);
copyBtn.addEventListener("click", copyEntry);

todayDate.textContent = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric"
});

renderMoment();