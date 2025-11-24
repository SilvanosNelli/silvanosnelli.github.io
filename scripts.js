function displayPane(paneName) {
    const pane = document.getElementById(paneName);
    const allPanes = document.getElementsByClassName('window-pane');
    for (let i = 0; i < allPanes.length; i++) {
        allPanes[i].style.display = 'none';
    }
    if (pane) {
        pane.style.display = 'block';
    } else {
        console.error(`Pane with name ${paneName} not found.`);
    }
}
