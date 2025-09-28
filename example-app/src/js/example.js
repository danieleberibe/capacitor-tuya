import { TuyaPlugin } from 'capacitor-tuya';

window.testEcho = () => {
    const inputValue = document.getElementById("echoInput").value;
    TuyaPlugin.echo({ value: inputValue })
}
