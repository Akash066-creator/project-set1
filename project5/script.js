const insert = document.getElementById('insert');
window.addEventListener('keydown',(e) => {
    insert.innerHTML = `
    <div class="color">
        <table id="table" border="1px" align="center">
                <tr>
                    <th>Key</th>
                    <th>keyCode</th>
                    <th>code</th>
                </tr>
                <tr>
                    <td>${e.key===" "?"space":e.key}</td>
                    <td>${e.keyCode}</td>
                    <td>${e.code}</td>
                </tr>
            </table>
        </div>
        
    `
});