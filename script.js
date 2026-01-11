function generatePDF() {
    const form = document.getElementById('pdf_form');

    if (!form.checkValidity()) {
        form.reportValidity();
        return; 
    }

    const clone = form.cloneNode(true);
    const btnInClone = clone.querySelector('#downloadPDF');
    if(btnInClone) btnInClone.remove();


    html2pdf()
        .from(clone)
        .outputPdf('bloburl')
        .then(function(pdfUrl){
            window.open(pdfUrl, '_blank'); 
        });
}

const btn = document.getElementById('downloadPDF');
btn.addEventListener('click', generatePDF);
