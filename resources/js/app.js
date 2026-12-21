import DOMPurify from 'dompurify';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';

const toolbar = [
    [{ font: [] }, { size: ['small', false, 'large', 'huge'] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ color: [] }, { background: [] }],
    [{ script: 'super' }, { script: 'sub' }],
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    ['blockquote', 'code-block'],
    [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
    [{ direction: 'rtl' }, { align: [] }],
    ['link', 'clean'],
];

const sanitize = html => DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
        'p', 'br', 'b', 'strong', 'em', 'i', 'u', 's', 'a', 'span', 'sup', 'sub',
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'pre', 'code', 'ol', 'ul', 'li', 'div',
    ],
    ALLOWED_ATTR: ['href', 'class', 'style', 'dir', 'rel', 'target'],
    ALLOW_DATA_ATTR: false,
    ADD_ATTR: ['data-list'],
});

for (const container of document.querySelectorAll('[data-address-field]')) {
    const field = document.getElementById(container.dataset.addressField);
    const editor = new Quill(container, {
        theme: 'snow',
        bounds: container,
        placeholder: 'Write here…',
        modules: { toolbar },
    });

    // Read the escaped field instead of inserting stored markup into the page.
    editor.setContents(editor.clipboard.convert({ html: sanitize(field.value) }), 'silent');
    const sync = () => {
        field.value = sanitize(editor.root.innerHTML);
    };
    sync();
    editor.on('text-change', sync);
}
