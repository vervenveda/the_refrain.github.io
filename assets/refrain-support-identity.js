/* RF-HERO05 — Refrain-only creator gift identity override.
 * Apply AFTER the canonical VNV support component has mounted.
 * Never edit the VNV global module or affect other page routes.
 * The handle and exclusivity warning were provided explicitly by the creator.
 */
(() => {
  "use strict";
  if (document.body?.dataset.refrainTitle !== "The Refrain") return;
  const card = document.getElementById("vnv-global-support");
  if (!card || card.dataset.refrainIdentity === "confirmed") return;

  const account = "$jenniferkaypearl";
  const cashUrl = "https://cash.app/$jenniferkaypearl";
  const link = card.querySelector("a.vnv-support-button");
  const label = [...card.querySelectorAll("strong")].find(node => node.textContent.includes("Cash App:"));
  const disclaimer = card.querySelector("small");
  if (!link || !label || !disclaimer) return;

  label.textContent = "Official personal Cash App: " + account;
  link.href = cashUrl;
  link.textContent = "Open " + account + " on Cash App";
  link.setAttribute("aria-label", "Open Jennifer Pearl’s official personal Cash App " + account);
  link.rel = "noopener noreferrer";
  link.target = "_blank";

  const statement = document.createElement("p");
  statement.id = "refrain-support-authenticity";
  statement.textContent = "Jennifer Pearl's official personal Cash App for gifts is " + account +
    ". I do not authorize other Cash App names or donation links for personal gifts. Treat any different name or payment link claiming to represent me as potentially fraudulent. Please verify the recipient before sending anything.";
  link.before(statement);

  const access = document.createElement("p");
  access.id = "refrain-support-free-access";
  access.textContent = "Our online resources are free to use. I will never charge an access fee unless a particular paid offering is clearly identified in advance. Personal gifts are always optional and are not required for access.";
  disclaimer.before(access);

  disclaimer.textContent = "Personal Cash App gifts are for Jennifer Pearl and her family, not Bazaar Art LLC business payments, political campaign contributions, or tax-deductible charitable donations. No payment is required to use The Refrain. The former Stripe business support option is unavailable.";
  card.dataset.refrainIdentity = "confirmed";
})();
