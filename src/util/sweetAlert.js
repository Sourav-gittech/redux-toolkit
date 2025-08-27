import Swal from "sweetalert2";

const generateAlert = (alertTitle, alertText, alertIcon) => {
    Swal.fire({
        title: alertTitle,
        text: alertText,
        icon: alertIcon
    });
}

export default generateAlert;