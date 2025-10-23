# DynamicAngularFormAssignment

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.6.

## Development server

```bash
cd dynamic-angular-form-assignment
npm install
```

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.


## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.


## Example Usage in Template

<dynamic-form
    [schema]="schema"
    (submitted)="onFormSubmitted($event)">
</dynamic-form>


## Sample schema, set the schema in src\environments\environment.ts

{
  "title": "User Registration",
  "fields": [
    {
      "label": "Full Name",
      "name": "fullName",
      "type": "text",
      "required": true
    }
  ]
}





