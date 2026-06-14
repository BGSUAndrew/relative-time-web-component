class RelativeTime extends HTMLElement {
    constructor() {
        super()
    }
    connectedCallback() {
        var getDate = Temporal.Now.instant();
        var convert = getDate.toString()
        window.alert(convert);
    }
}

customElements.define('relative-time', RelativeTime)