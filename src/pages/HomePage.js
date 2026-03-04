class HomePage extends HTMLElement {
    connectedCallback(){
        this.innerHTML = `
        <ion-card>
            <ion-card-header>
                <ion-card-title> Konverter duljina </ion-card-title>
            </ion-card-header>
            <ion-card-content>
            <ion-item>
            <ion-label> Od: </ion-label>
            <ion-select id = "from-unit" placeholder = "Odaberi jedinicu"> </ion-select>
            </ion-item>
            <ion-item>
            <ion-input id = "input-value" type = "number" placeholder = "Unesi vrijednost" value = "1"> </ion-input>
            </ion-item>
             <ion-item>
            <ion-label> Do: </ion-label>
            <ion-select id = "to-unit" placeholder = "Odaberi jedinicu"> </ion-select>
            </ion-item>
            <ion-item>
            <ion-input id = "output-value" type = "number" placeholder = "Rezultat" readonly> </ion-input>
            </ion-item>
            <ion-item>
            <ion-button id = "reverse-btn">Obrni jedinice </ion-button>
            </item-item>
            </ion-card-content>
            </ion-card>
        `;
    this.inputValue = document.getElementById("input-value");
    this.outputValue = document.getElementById("output-value");
    this.fromUnitSelect = document.getElementById("from-unit");
    this.toUnitSelect = document.getElementById("to-unit");
    this.reverseBtn = document.getElementById("reverse-btn");
 this.units = [
    {name: "Metri (m)", factor: 1},
    {name: "Centimetri (cm)", factor: 100},
];
this.populateUnits();
}
populateUnits() {
    let jediniceHTML = '';
    for(const unit of this.units)
        { 
    jediniceHTML += `
        <ion-select-option value="${unit.name}">
        ${unit.name}
        </ion-select-option>    
    `;
}   
this.fromUnitSelect.innerHTML = jediniceHTML;
this.toUnitSelect.innerHTML = jediniceHTML;

this.fromUnitSelect.value = this.units[0].name;
this.toUnitSelect.value = this.units[1].name;
}
nadjiFaktor(naziv)
{
    for(const jedinica of this.units)
    {
        if(jedinica.name === naziv)
            return jedinica.factor;
    }
    return null;
}
updateConversion()
{
    var vrijednost = parseFloat(this.inputValue.value) || 0;
    var fromUnit = this.fromUnitSelect.value;
    var toUnit = this.toUnitSelect.value;

    var fromFactor = this.nadjiFaktor(fromUnit);
    var toFactor = this.nadjiFaktor(toUnit);

    if(fromFactor && toFactor)
    {
        var rezultat = (vrijednost / fromFactor) * toFactor;
        this.outputValue.value = rezultat.toFixed(4);
    } else
    {
        this.outputValue.value = '';
    }
}
addEventListeners()
{
    this.fromUnitSelect.addEventListener('ionChange', this.updateConversion.bind(this));
    this.toUnitSelect.addEventListener('ionChange', this.updateConversion.bind(this));
    this.inputValue.addEventListener('ionInput', this.updateConversion.bind(this));

this.units = [
    {name: "Metri (m)", factor: 1},
    {name: "Centimetri (cm)", factor: 100},
];
this.populateUnits();
this.addEventListeners();
}
obrniJedinice()
{
    const trenutnoOd = this.fromUnitSelect.value;
    const trenutnoDo = this.toUnitSelect.value;

    this.fromUnitSelect.value = trenutnoDo;
    this.toUnitSelect.value = trenutnoOd;

    this.updateConversion();
}
addEventListeners()
{
    this.fromUnitSelect.addEventListener('ionChange', this.updateConversion.bind(this));
    this.toUnitSelect.addEventListener('ionChange', this.updateConversion.bind(this));
    this.inputValue.addEventListener('ionInput', this.updateConversion.bind(this));
    
    this.reverseBtn.addEventListener('click', this.obrniJedinice.bind(this));
}
}
customElements.define('home-page', HomePage);