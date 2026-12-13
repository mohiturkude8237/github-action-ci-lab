function login(username, password) {
    if (username && password) {
        return "Login successful";
    }

    return "Login failed";
}

module.exports = login;
