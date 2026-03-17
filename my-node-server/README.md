# My Node.js Server

This project is a simple Node.js server that serves two pages: a home page and a contact page. It uses the built-in `http` and `fs` modules to handle HTTP requests and serve HTML files.

## Project Structure

```
my-node-server
├── src
│   └── app.js
├── pages
│   ├── home.html
│   └── contact.html
├── package.json
└── README.md
```

## Getting Started

To set up the project, follow these steps:

1. **Initialize the project**:
   Run the following command to create a `package.json` file:
   ```
   npm init -y
   ```
   Make sure to set the type as "module" in the `package.json`.

2. **Create the directories and files**:
   - Create a `src` directory and add `app.js` inside it.
   - Create a `pages` directory and add `home.html` and `contact.html` inside it.

3. **Implement the server logic**:
   Add the necessary code to `app.js` to handle requests to `/home` and `/contact`, and return a 404 message for any other routes.

4. **Run the server**:
   Use the following command to start the server:
   ```
   node src/app.js
   ```

5. **Access the pages**:
   Open your browser and navigate to:
   - `http://localhost:3000/home` for the home page
   - `http://localhost:3000/contact` for the contact page

6. **Version control**:
   Initialize a git repository, add your files, commit your changes, and push to a public remote repository.

## License

This project is open-source and available under the MIT License.