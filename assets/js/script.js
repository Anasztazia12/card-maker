// Milestone 2 - student version
// Same UI/features, but simpler and shorter code structure.

// ---------- 1) Select HTML elements ----------
const nameInput = document.getElementById("name");
const titleInput = document.getElementById("title");
const companyInput = document.getElementById("company");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const facebookEnabled = document.getElementById("facebookEnabled");
const instagramEnabled = document.getElementById("instagramEnabled");
const tiktokEnabled = document.getElementById("tiktokEnabled");
const githubEnabled = document.getElementById("githubEnabled");
const facebookUrlInput = document.getElementById("facebookUrl");
const instagramUrlInput = document.getElementById("instagramUrl");
const tiktokUrlInput = document.getElementById("tiktokUrl");
const githubUrlInput = document.getElementById("githubUrl");
const facebookIconButton = document.getElementById("facebookIconButton");
const instagramIconButton = document.getElementById("instagramIconButton");
const tiktokIconButton = document.getElementById("tiktokIconButton");
const githubIconButton = document.getElementById("githubIconButton");
const nameFontFamilyInput = document.getElementById("nameFontFamily");
const nameFontColorInput = document.getElementById("nameFontColor");
const nameFontSizeInput = document.getElementById("nameFontSize");
const nameFontWeightInput = document.getElementById("nameFontWeight");
const otherFontFamilyInput = document.getElementById("otherFontFamily");
const otherFontColorInput = document.getElementById("otherFontColor");
const otherFontSizeInput = document.getElementById("otherFontSize");
const otherFontWeightInput = document.getElementById("otherFontWeight");
const cardColorInput = document.getElementById("cardColor");
const backgroundButton = document.getElementById("backgroundButton");
const backgroundModal = document.getElementById("backgroundModal");
const backgroundGallery = document.getElementById("backgroundGallery");
const okBackgroundBtn = document.getElementById("okBackground");
const cancelBackgroundBtn = document.getElementById("cancelBackground");
const logoInput = document.getElementById("logoInput");
const uploadButton = document.getElementById("uploadButton");
const deleteLogoButton = document.getElementById("deleteLogoButton");
const logoPositionLeft = document.getElementById("logoPositionLeft");
const logoPositionRight = document.getElementById("logoPositionRight");
const logoSizeInput = document.getElementById("logoSize");
const logoSizeValue = document.getElementById("logoSizeValue");
const logoPositionContainer = document.getElementById("logoPositionContainer");
const logoBgColorInput = document.getElementById("logoBgColor");
const logoBgTransparent = document.getElementById("logoBgTransparent");
const profileImageInput = document.getElementById("profileImageInput");
const uploadProfileImageButton = document.getElementById("uploadProfileImageButton");
const deleteProfileImageButton = document.getElementById("deleteProfileImageButton");
const profileImagePositionLeft = document.getElementById("profileImagePositionLeft");
const profileImagePositionRight = document.getElementById("profileImagePositionRight");
const profileImageSizeInput = document.getElementById("profileImageSize");
const profileImageSizeValue = document.getElementById("profileImageSizeValue");
const profileImagePositionContainer = document.getElementById("profileImagePositionContainer");
const profileImageBgColorInput = document.getElementById("profileImageBgColor");
const profileImageBgTransparent = document.getElementById("profileImageBgTransparent");
const businessCardPreview = document.getElementById("businessCardPreview");
const previewLogo = document.getElementById("previewLogo");
const previewProfileImage = document.getElementById("previewProfileImage");
const previewName = document.getElementById("previewName");
const previewTitle = document.getElementById("previewTitle");
const previewCompany = document.getElementById("previewCompany");
const previewEmail = document.getElementById("previewEmail");
const previewPhone = document.getElementById("previewPhone");
const previewSocialLinks = document.getElementById("previewSocialLinks");
const previewFacebook = document.getElementById("previewFacebook");
const previewInstagram = document.getElementById("previewInstagram");
const previewTiktok = document.getElementById("previewTiktok");
const previewGithub = document.getElementById("previewGithub");
const stepSubtitle = document.getElementById("stepSubtitle");
const stepNumber = document.getElementById("stepNumber");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const businessCardForm = document.getElementById("businessCardForm");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const downloadPdfButton = document.getElementById("downloadPdfButton");
const downloadJpgButton = document.getElementById("downloadJpgButton");
const downloadVcardButton = document.getElementById("downloadVcardButton");
const fileName = document.getElementById("fileName");
const profileImageFileName = document.getElementById("profileImageFileName");
const statusText = document.getElementById("statusText");

let appliedBackground = "";
let draftBackground = "";

// Required fields for step 1 validation.
const requiredFields = [
    { input: nameInput, label: "Name" },
    { input: emailInput, label: "Email" },
];

const socialItems = [
    { enabled: facebookEnabled, url: facebookUrlInput, button: facebookIconButton, preview: previewFacebook, label: "Facebook", type: "facebook" },
    { enabled: instagramEnabled, url: instagramUrlInput, button: instagramIconButton, preview: previewInstagram, label: "Instagram", type: "instagram" },
    { enabled: tiktokEnabled, url: tiktokUrlInput, button: tiktokIconButton, preview: previewTiktok, label: "TikTok", type: "tiktok" },
    { enabled: githubEnabled, url: githubUrlInput, button: githubIconButton, preview: previewGithub, label: "GitHub", type: "github" },
];

// Shared config for logo and profile image controls.
const imageConfigs = {
    logo: {
        input: logoInput,
        uploadBtn: uploadButton,
        deleteBtn: deleteLogoButton,
        preview: previewLogo,
        container: logoPositionContainer,
        leftRadio: logoPositionLeft,
        rightRadio: logoPositionRight,
        sizeInput: logoSizeInput,
        sizeValue: logoSizeValue,
        bgColor: logoBgColorInput,
        transparent: logoBgTransparent,
        fileNameEl: fileName,
        emptyText: "No logo uploaded",
        filePrefix: "Logo",
        uploadedMsg: "Logo uploaded.",
        deletedMsg: "Logo deleted.",
        leftClass: "logo-left",
        rightClass: "logo-right",
    },
    profile: {
        input: profileImageInput,
        uploadBtn: uploadProfileImageButton,
        deleteBtn: deleteProfileImageButton,
        preview: previewProfileImage,
        container: profileImagePositionContainer,
        leftRadio: profileImagePositionLeft,
        rightRadio: profileImagePositionRight,
        sizeInput: profileImageSizeInput,
        sizeValue: profileImageSizeValue,
        bgColor: profileImageBgColorInput,
        transparent: profileImageBgTransparent,
        fileNameEl: profileImageFileName,
        emptyText: "No profile image uploaded",
        filePrefix: "Profile image",
        uploadedMsg: "Profile image uploaded.",
        deletedMsg: "Profile image deleted.",
        leftClass: "profile-image-left",
        rightClass: "profile-image-right",
    },
};

// Show an element.
function show(element) {
    element.classList.remove("hidden");
}

// Hide an element.
function hide(element) {
    element.classList.add("hidden");
}

// Show feedback text under the form.
function setStatus(message) {
    statusText.textContent = message || "";
}

// Add https:// if user did not type protocol.
function normalizeUrl(value) {
    const clean = value.trim();
    if (!clean) {
        return "";
    }
    if (/^https?:\/\//i.test(clean)) {
        return clean;
    }
    return `https://${clean}`;
}

// Check if preview image has a source.
function hasImage(config) {
    return Boolean(config.preview.getAttribute("src"));
}

// Add both input and change listeners to controls.
function bindInputAndChange(elements, handler) {
    elements.forEach((el) => {
        el.addEventListener("input", handler);
        el.addEventListener("change", handler);
    });
}

// Switch between step 1 and step 2 screens.
function updateStep(step) {
    stepNumber.textContent = String(step);

    if (step === 1) {
        stepSubtitle.textContent = "Enter your basic information to get started.";
        show(step1);
        hide(step2);
        hide(backBtn);
        show(nextBtn);
        hide(downloadPdfButton);
        hide(downloadJpgButton);
        hide(downloadVcardButton);
        return;
    }

    stepSubtitle.textContent = "Customize your card with colors, fonts, logo, and profile image.";
    hide(step1);
    show(step2);
    show(backBtn);
    hide(nextBtn);
    show(downloadPdfButton);
    show(downloadJpgButton);
    show(downloadVcardButton);
}

// Highlight required inputs if empty.
function markRequiredFieldErrors() {
    requiredFields.forEach(({ input }) => {
        if (input.value.trim()) {
            input.classList.remove("input-error");
        } else {
            input.classList.add("input-error");
        }
    });
}

// Validate step 1 before moving forward or exporting.
function validateStepOne() {
    markRequiredFieldErrors();

    const missing = requiredFields
        .filter(({ input }) => !input.value.trim())
        .map(({ label }) => label);

    if (missing.length > 0) {
        setStatus(`Please fill in: ${missing.join(", ")}. Logo and Profile Image upload is available on Step 2.`);
        return false;
    }

    return true;
}

// Show optional text only when user entered value.
function updateOptionalField(input, preview) {
    const value = input.value.trim();
    if (value) {
        preview.textContent = value;
        show(preview);
    } else {
        hide(preview);
    }
}

// Update social URL inputs and social preview links.
function updateSocialLinks() {
    let hasAny = false;

    socialItems.forEach((item) => {
        if (item.enabled.checked) {
            show(item.url);
        } else {
            hide(item.url);
            item.url.value = "";
        }

        const rawUrl = item.url.value.trim();
        const textSpan = item.preview.querySelector(".social-link-text");

        if (item.enabled.checked && rawUrl) {
            item.preview.href = normalizeUrl(rawUrl);
            item.preview.title = `${item.label}: ${rawUrl}`;
            if (textSpan) {
                textSpan.textContent = rawUrl;
            }
            show(item.preview);
            hasAny = true;
        } else {
            item.preview.removeAttribute("href");
            if (textSpan) {
                textSpan.textContent = "";
            }
            hide(item.preview);
        }
    });

    if (hasAny) {
        show(previewSocialLinks);
    } else {
        hide(previewSocialLinks);
    }
}

// Update preview text from form values.
function updatePreviewText() {
    previewName.textContent = nameInput.value.trim() || "Name";
    previewEmail.textContent = emailInput.value.trim() || "email@example.com";
    previewPhone.textContent = phoneInput.value.trim() || "+44 1234 567890";

    updateOptionalField(titleInput, previewTitle);
    updateOptionalField(companyInput, previewCompany);
    updateSocialLinks();
}

// Apply selected typography to one element.
function applyTextStyle(element, family, color, size, weight) {
    element.style.fontFamily = family;
    element.style.color = color;
    element.style.fontSize = `${size}px`;
    element.style.fontWeight = weight;
}

// Apply typography settings to all preview texts.
function updateTypography() {
    applyTextStyle(
        previewName,
        nameFontFamilyInput.value,
        nameFontColorInput.value,
        nameFontSizeInput.value,
        nameFontWeightInput.value,
    );

    [previewTitle, previewCompany, previewEmail, previewPhone, previewSocialLinks].forEach((el) => {
        applyTextStyle(
            el,
            otherFontFamilyInput.value,
            otherFontColorInput.value,
            otherFontSizeInput.value,
            otherFontWeightInput.value,
        );
    });
}

// Apply background color and selected background image.
function applyBackground() {
    businessCardPreview.style.backgroundColor = cardColorInput.value;

    const useDraftBackground = !backgroundModal.classList.contains("hidden");
    const activeBackground = useDraftBackground ? draftBackground : appliedBackground;

    if (activeBackground) {
        businessCardPreview.style.backgroundImage = `url('${activeBackground}')`;
    } else {
        businessCardPreview.style.backgroundImage = "none";
    }
}

// Mark selected image in the background picker modal.
function updateSelectedBackgroundState(selectedPath) {
    const options = backgroundGallery.querySelectorAll(".bg-option");
    options.forEach((option) => {
        option.classList.toggle("selected", option.dataset.bg === selectedPath);
    });
}

// Open background picker modal.
function openBackgroundModal() {
    draftBackground = appliedBackground;
    updateSelectedBackgroundState(draftBackground);
    show(backgroundModal);
    backgroundModal.setAttribute("aria-hidden", "false");
}

// Close background picker modal.
function closeBackgroundModal() {
    hide(backgroundModal);
    backgroundModal.setAttribute("aria-hidden", "true");
}

// Preview selected background before user confirms it.
function selectDraftBackground(path) {
    draftBackground = path;
    updateSelectedBackgroundState(path);
    applyBackground();
    setStatus("Preview updated. Click OK to keep this background.");
}

// Save selected background.
function applySelectedBackground() {
    appliedBackground = draftBackground;
    applyBackground();
    closeBackgroundModal();
    setStatus(appliedBackground ? "Background applied." : "No background image selected.");
}

// Cancel modal selection and restore old background.
function cancelBackgroundSelection() {
    draftBackground = appliedBackground;
    applyBackground();
    closeBackgroundModal();
    setStatus("Background selection canceled.");
}

// Build background image buttons dynamically.
function createBackgroundOptions() {
    backgroundGallery.innerHTML = "";

    for (let i = 1; i <= 44; i += 1) {
        const path = `assets/images/card-background${i}.png`;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "bg-option";
        button.dataset.bg = path;

        const image = document.createElement("img");
        image.src = path;
        image.alt = "Business card background";

        button.appendChild(image);
        button.addEventListener("click", () => selectDraftBackground(path));
        backgroundGallery.appendChild(button);
    }
}

// Manage no-logo layout class based on visible images.
function updateLogoLayoutState() {
    const logoVisible = hasImage(imageConfigs.logo) && !previewLogo.classList.contains("hidden");
    const profileVisible = hasImage(imageConfigs.profile) && !previewProfileImage.classList.contains("hidden");
    businessCardPreview.classList.toggle("no-logo", !(logoVisible || profileVisible));
}

// Show/hide image editor sections based on uploads.
function syncUploadEditorVisibility() {
    Object.values(imageConfigs).forEach((config) => {
        if (hasImage(config)) {
            show(config.container);
            show(config.deleteBtn);
        } else {
            hide(config.container);
            hide(config.deleteBtn);
            hide(config.preview);
            config.fileNameEl.textContent = config.emptyText;
        }
    });

    updateLogoLayoutState();
}

// Apply size, position and background style for one image type.
function updateImageStyle(config) {
    if (!hasImage(config)) {
        syncUploadEditorVisibility();
        return;
    }

    const size = Number(config.sizeInput.value);
    const transparent = config.transparent.checked;

    config.sizeValue.textContent = String(size);
    config.preview.style.width = `${size}px`;
    config.preview.style.height = `${size}px`;

    if (config.leftRadio.checked) {
        config.preview.classList.add(config.leftClass);
        config.preview.classList.remove(config.rightClass);
    } else {
        config.preview.classList.add(config.rightClass);
        config.preview.classList.remove(config.leftClass);
    }

    config.bgColor.disabled = transparent;
    if (transparent) {
        config.preview.style.background = "transparent";
        config.preview.classList.remove("has-bg");
    } else {
        config.preview.style.background = config.bgColor.value;
        config.preview.classList.add("has-bg");
    }

    updateLogoLayoutState();
}

// Read uploaded image file and show it in preview.
function readImageFile(file, config) {
    const reader = new FileReader();
    reader.onload = () => {
        config.preview.src = reader.result;
        show(config.preview);
        config.fileNameEl.textContent = `${config.filePrefix}: ${file.name}`;
        syncUploadEditorVisibility();
        updateImageStyle(config);
        setStatus(config.uploadedMsg);
    };
    reader.readAsDataURL(file);
}

// Remove uploaded image and reset controls.
function clearImageFile(config) {
    config.input.value = "";
    config.preview.removeAttribute("src");
    syncUploadEditorVisibility();
    setStatus(config.deletedMsg);
}

// Create safe filename for downloads.
function getSafeFileName() {
    const raw = nameInput.value.trim() || "business-card";
    const safe = raw.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    return safe || "business-card";
}

// Fixed capture layout so PDF/JPG exports look identical on every screen size.
// The live preview uses responsive width/padding (see style.css media queries), which would
// otherwise make the exported image look different (e.g. stretched) on a phone vs a laptop.
const EXPORT_CARD_WIDTH_PX = 480;
const EXPORT_CARD_MIN_HEIGHT_PX = 270;
const EXPORT_CARD_PADDING_TOP_PX = 110;
const EXPORT_CARD_PADDING_TOP_NO_LOGO_PX = 68;

// Render the card at a fixed desktop-equivalent size and capture it as a canvas.
async function captureCardCanvas() {
    if (!window.html2canvas) {
        return null;
    }

    const savedStyle = {
        boxShadow: businessCardPreview.style.boxShadow,
        animation: businessCardPreview.style.animation,
        transition: businessCardPreview.style.transition,
        width: businessCardPreview.style.width,
        minHeight: businessCardPreview.style.minHeight,
        paddingTop: businessCardPreview.style.paddingTop,
    };

    // Remove visual effects that can make the capture look gray, and pin the layout
    // to the same fixed size regardless of the device's actual viewport width.
    businessCardPreview.style.boxShadow = "none";
    businessCardPreview.style.animation = "none";
    businessCardPreview.style.transition = "none";
    businessCardPreview.style.width = `${EXPORT_CARD_WIDTH_PX}px`;
    businessCardPreview.style.minHeight = `${EXPORT_CARD_MIN_HEIGHT_PX}px`;
    businessCardPreview.style.paddingTop = businessCardPreview.classList.contains("no-logo")
        ? `${EXPORT_CARD_PADDING_TOP_NO_LOGO_PX}px`
        : `${EXPORT_CARD_PADDING_TOP_PX}px`;

    try {
        return await window.html2canvas(businessCardPreview, {
            // Higher scale keeps text and logo sharp in the export.
            scale: 3,
            useCORS: true,
            // Force clean white capture background to avoid gray haze.
            backgroundColor: "#ffffff",
        });
    } finally {
        // Restore preview styles after export.
        businessCardPreview.style.boxShadow = savedStyle.boxShadow;
        businessCardPreview.style.animation = savedStyle.animation;
        businessCardPreview.style.transition = savedStyle.transition;
        businessCardPreview.style.width = savedStyle.width;
        businessCardPreview.style.minHeight = savedStyle.minHeight;
        businessCardPreview.style.paddingTop = savedStyle.paddingTop;
    }
}

// Export card preview as PDF.
async function downloadCardAsPdf() {
    if (!validateStepOne()) {
        return;
    }

    if (!window.html2canvas || !window.jspdf || !window.jspdf.jsPDF) {
        setStatus("PDF tools are not loaded. Please refresh the page and try again.");
        return;
    }

    try {
        setStatus("Generating PDF...");

        // Standard business card size (small PDF page).
        const cardWidthMm = 85;
        const cardHeightMm = 55;

        const canvas = await captureCardCanvas();

        const pdf = new window.jspdf.jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: [cardWidthMm, cardHeightMm],
        });

        const imageData = canvas.toDataURL("image/png");
        // Fill the full business-card page.
        pdf.addImage(imageData, "PNG", 0, 0, cardWidthMm, cardHeightMm);
        pdf.save(`${getSafeFileName()}.pdf`);

        setStatus("PDF downloaded successfully.");
    } catch (error) {
        console.error(error);
        setStatus("PDF generation failed. Please try again.");
    }
}

// Export card preview as a JPG image.
// On phones that support the Web Share API, this opens the native share sheet so the
// user can pick "Save Image" to store the JPG straight into their photo album.
async function downloadCardAsJpg() {
    if (!validateStepOne()) {
        return;
    }

    if (!window.html2canvas) {
        setStatus("Image tools are not loaded. Please refresh the page and try again.");
        return;
    }

    try {
        setStatus("Generating JPG...");

        const canvas = await captureCardCanvas();
        const fileName = `${getSafeFileName()}.jpg`;

        canvas.toBlob(async (blob) => {
            if (!blob) {
                setStatus("JPG generation failed. Please try again.");
                return;
            }

            const file = new File([blob], fileName, { type: "image/jpeg" });

            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({ files: [file], title: fileName });
                    setStatus("JPG shared successfully.");
                    return;
                } catch (error) {
                    if (error.name === "AbortError") {
                        // User canceled the share sheet; do nothing further.
                        setStatus("");
                        return;
                    }
                    // Sharing failed for another reason; fall back to a normal download below.
                }
            }

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setTimeout(() => URL.revokeObjectURL(url), 100);
            setStatus("JPG downloaded successfully.");
        }, "image/jpeg", 0.95);
    } catch (error) {
        console.error(error);
        setStatus("JPG generation failed. Please try again.");
    }
}

// Export contact data as vCard file.
function downloadCardAsVcard() {
    if (!validateStepOne()) {
        return;
    }

    try {
        setStatus("Generating vCard...");

        const vcardLines = [
            "BEGIN:VCARD",
            "VERSION:3.0",
            "PRODID:-//Business Card Generator//EN",
            `FN:${nameInput.value.trim()}`,
            `N:${nameInput.value.trim()};;;`,
        ];

        const title = titleInput.value.trim();
        const company = companyInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();

        if (title) {
            vcardLines.push(`TITLE:${title}`);
        }
        if (company) {
            vcardLines.push(`ORG:${company}`);
        }
        if (email) {
            vcardLines.push(`EMAIL;TYPE=INTERNET:${email}`);
        }
        if (phone) {
            vcardLines.push(`TEL;TYPE=VOICE:${phone}`);
        }

        socialItems.forEach((item) => {
            if (item.enabled.checked && item.url.value.trim()) {
                vcardLines.push(`X-SOCIALPROFILE;TYPE=${item.type}:${normalizeUrl(item.url.value.trim())}`);
            }
        });

        vcardLines.push("END:VCARD");

        const blob = new Blob([vcardLines.join("\n")], { type: "text/vcard;charset=utf-8" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);

        link.href = url;
        link.download = `${getSafeFileName()}.vcf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setTimeout(() => URL.revokeObjectURL(url), 100);
        setStatus("vCard downloaded successfully.");
    } catch (error) {
        console.error(error);
        setStatus("vCard generation failed. Please try again.");
    }
}

// Listen to typing/toggles on text and social fields.
function initTextAndSocialEvents() {
    [nameInput, titleInput, companyInput, emailInput, phoneInput].forEach((input) => {
        input.addEventListener("input", () => {
            updatePreviewText();
            markRequiredFieldErrors();
        });
    });

    socialItems.forEach((item) => {
        item.enabled.addEventListener("change", updatePreviewText);
        item.url.addEventListener("input", updatePreviewText);
        item.button.addEventListener("click", () => {
            item.enabled.checked = !item.enabled.checked;
            updatePreviewText();
        });
    });
}

// Listen to typography controls.
function initTypographyEvents() {
    [
        nameFontFamilyInput,
        nameFontColorInput,
        nameFontSizeInput,
        nameFontWeightInput,
        otherFontFamilyInput,
        otherFontColorInput,
        otherFontSizeInput,
        otherFontWeightInput,
    ].forEach((input) => {
        input.addEventListener("input", updateTypography);
    });
}

// Listen to upload/delete/style controls for one image config.
function initImageEvents(config) {
    config.uploadBtn.addEventListener("click", () => config.input.click());
    config.deleteBtn.addEventListener("click", () => clearImageFile(config));

    config.input.addEventListener("change", () => {
        const file = config.input.files[0];
        if (file) {
            readImageFile(file, config);
        } else {
            syncUploadEditorVisibility();
        }
    });

    bindInputAndChange(
        [config.leftRadio, config.rightRadio, config.sizeInput, config.bgColor, config.transparent],
        () => updateImageStyle(config),
    );
}

// Listen to background color and modal actions.
function initBackgroundEvents() {
    cardColorInput.addEventListener("input", applyBackground);
    backgroundButton.addEventListener("click", openBackgroundModal);
    okBackgroundBtn.addEventListener("click", applySelectedBackground);
    cancelBackgroundBtn.addEventListener("click", cancelBackgroundSelection);

    backgroundModal.addEventListener("click", (event) => {
        if (event.target === backgroundModal) {
            cancelBackgroundSelection();
        }
    });
}

// Listen to step buttons and export buttons.
function initNavigationEvents() {
    businessCardForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!step1.classList.contains("hidden")) {
            nextBtn.click();
        }
    });

    nextBtn.addEventListener("click", () => {
        if (!validateStepOne()) {
            statusText.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }
        updateStep(2);
        requestAnimationFrame(() => {
            step2.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        setStatus("");
    });

    backBtn.addEventListener("click", () => {
        updateStep(1);
        setStatus("");
    });

    downloadPdfButton.addEventListener("click", downloadCardAsPdf);
    downloadJpgButton.addEventListener("click", downloadCardAsJpg);
    downloadVcardButton.addEventListener("click", downloadCardAsVcard);
}

// Start app: build UI and attach all listeners.
function initApp() {
    createBackgroundOptions();
    initTextAndSocialEvents();
    initTypographyEvents();
    initImageEvents(imageConfigs.logo);
    initImageEvents(imageConfigs.profile);
    initBackgroundEvents();
    initNavigationEvents();

    updateStep(1);
    updatePreviewText();
    updateTypography();
    applyBackground();
    syncUploadEditorVisibility();
    updateImageStyle(imageConfigs.logo);
    updateImageStyle(imageConfigs.profile);
}

document.addEventListener("DOMContentLoaded", initApp);
