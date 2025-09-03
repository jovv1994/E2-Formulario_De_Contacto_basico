const borderOk = "1px solid #37d32fff";
const borderError = "1px solid #d32f2f";
const dGet = (id) => document.getElementById(id);

const rules = {
    uname: {
        test: v => v.length >= 3,
        message1: "El nombre es requerido",
        message2: "El nombre debe tener al menos 3 caracteres"
    },
    email: {
        test: v => /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(v),
        message1: "El email es requerido",
        message2: "Ingrese un email válido"
    },
    phone: {
        test: v => /^\+\d{12}$/.test(v),
        message: "El número de teléfono no es válido"
    },
    message: {
        test: v => v.length >= 10,
        message1: "El mensaje es requerido",
        message2: "El mensaje debe tener al menos 10 caracteres"
    },
}

const isEmpty = v => v.length === 0;

function validateForm(e){
    e.preventDefault();
    let isValid = true;

    ["uname", "email", "phone", "message"].forEach(field => {
        if (!validateFields(field, field + "val")) {
            isValid = false;
        }
    });

    // Validaciones de los campos del formulario
    validateFields("uname", "unameval");
    validateFields("email", "emailval");
    validateFields("phone", "phoneval")
    validateFields("message", "messageval")

    if (!dGet("terms").checked){
        dGet("termsval").innerHTML = "Debes aceptar los términos";
        isValid = false;
    }

    if (isValid) {
        alert("Formulario enviado correctamente");
    }
}

function validateFields(idE, idT){
    let v = dGet(idE).value;
    let border = borderOk, message = "";
    let valid = true;

    if (idE == "phone") {
        if (!rules[idE].test(v)) {
            border = borderError;
            message = rules[idE].message;
            valid = false;
        }
    } else{
        if(isEmpty(v)){
            border = borderError;
            message = rules[idE].message1;
            valid = false;
        } else if (!rules[idE].test(v)) {
            border = borderError;
            message = rules[idE].message2;
            valid = false;
        }
    }

    dGet(idE).style.border = border;
    dGet(idT).innerHTML = message;

    return valid;
}

dGet("contactForm").addEventListener("submit", validateForm);

["uname", "email", "phone", "message"].forEach(field => {
    dGet(field).addEventListener("input", () => validateFields(field, field + "val"));
});

dGet("terms").addEventListener("change", function () {
    if (this.checked) {
        dGet("termsval").innerHTML = "";
    }
});