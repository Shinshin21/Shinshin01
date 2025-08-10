document.addEventListener('DOMContentLoaded', () => {
    const langBtns = document.querySelectorAll('.lang-btn');
    const formTitle = document.getElementById('form-title');
    const submitBtn = document.getElementById('submit-btn');
    const labels = document.querySelectorAll('label');
    const helperTexts = document.querySelectorAll('.helper-text');
    const logoTitle = document.getElementById('header-title');
    const loanForm = document.getElementById('loan-form');
    const requiredFields = loanForm.querySelectorAll('[required]');
    const successMessage = document.querySelector('.success-message');
    const successTitle = document.getElementById('success-title');
    const successText = document.getElementById('success-text');

    const translations = {
        my: {
            logo: "Wealth Finance",
            title: "ချေးငွေလျှောက်လွှာပုံစံ",
            submit: "တင်သွင်းရန်",
            labels: {
                "full-name": "အမည်အပြည့်အစုံ",
                "nrc-number": "မှတ်ပုံတင်နံပါတ်",
                "phone-number": "ဖုန်းနံပါတ်",
                "address": "လိပ်စာ",
                "occupation": "အလုပ်အကိုင်",
                "loan-usage": "ချေးငွေသုံးစွဲမည့်နေရာ",
                "nrc-front-upload": "မှတ်ပုံတင် (ရှေ့)",
                "nrc-back-upload": "မှတ်ပုံတင် (နောက်)",
                "household-form-upload": "အိမ်ထောင်စုဇယားပုံ",
                "loan-amount": "ချေးငွေပမာဏ (MMK)",
                "loan-term": "ချေးငွေသက်တမ်း",
                "loan-purpose": "ချေးငွေရယူလိုသည့်ရည်ရွယ်ချက်"
            },
            helpers: {
                "loan-amount": "(သင့်အတွက် လိုအပ်သည့်ပမာဏ)",
                "loan-purpose": "(ပြည့်စုံစွာ ရေးသားပါ)"
            },
            success: {
                title: "အောင်မြင်ပါသည်",
                text: "သင့်အချက်အလက်များအား စီစစ်ပြီး ပြန်လည်အကြောင်းကြားပါမည်။"
            }
        },
        en: {
            logo: "Wealth Finance",
            title: "Loan Application Form",
            submit: "Submit",
            labels: {
                "full-name": "Full Name",
                "nrc-number": "NRC Number",
                "phone-number": "Phone Number",
                "address": "Address",
                "occupation": "Occupation",
                "loan-usage": "Loan Usage",
                "nrc-front-upload": "Upload NRC (Front)",
                "nrc-back-upload": "Upload NRC (Back)",
                "household-form-upload": "Upload Household Form",
                "loan-amount": "Requested Loan Amount (MMK)",
                "loan-term": "Loan Term",
                "loan-purpose": "Loan Purpose"
            },
            helpers: {
                "loan-amount": "(The amount you need)",
                "loan-purpose": "(Write in detail)"
            },
            success: {
                title: "Success",
                text: "We will review your information and get back to you."
            }
        }
    };

    function switchLanguage(lang) {
        langBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`.lang-btn[data-lang="${lang}"]`).classList.add('active');
        document.documentElement.lang = lang;

        logoTitle.textContent = translations[lang].logo;
        formTitle.textContent = translations[lang].title;
        submitBtn.textContent = translations[lang].submit;
        successTitle.textContent = translations[lang].success.title;
        successText.textContent = translations[lang].success.text;

        labels.forEach(label => {
            const inputId = label.getAttribute('for');
            label.textContent = translations[lang].labels[inputId] || label.textContent;
        });

        helperTexts.forEach(helper => {
            const labelFor = helper.closest('label').getAttribute('for');
            helper.textContent = translations[lang].helpers[labelFor] || '';
        });
    }

    function validateForm() {
        let isFormValid = true;
        requiredFields.forEach(field => {
            if (field.type === 'file') {
                if (field.files.length === 0) {
                    isFormValid = false;
                }
            } else if (field.type === 'select-one') {
                if (field.value === "") {
                    isFormValid = false;
                }
            } else {
                if (field.value.trim() === '') {
                    isFormValid = false;
                }
            }
        });
        submitBtn.disabled = !isFormValid;
    }

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchLanguage(btn.dataset.lang);
        });
    });

    requiredFields.forEach(field => {
        field.addEventListener('input', validateForm);
    });

    loanForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!submitBtn.disabled) {
            loanForm.style.display = 'none';
            successMessage.style.display = 'block';
            successMessage.style.backgroundColor = 'transparent'; /* Set success message background to transparent */
        }
    });

    // Initial validation check and language setting
    validateForm();
    switchLanguage('my');
});
