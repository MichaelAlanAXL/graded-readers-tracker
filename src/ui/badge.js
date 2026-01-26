export function createReadBadge(onRemove) {
    const badge = document.createElement("div");
    badge.className = "read-badge";
    badge.innerText = "READ";

    badge.onclick = (e) => {
        e.stopPropagation();
        onRemove();
        badge.remove();
    };

    return badge;
}