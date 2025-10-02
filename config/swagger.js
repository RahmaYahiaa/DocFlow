import swaggerJSDoc from "swagger-jsdoc";
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "DocFlow API",
      version: "1.0.0",
      description:
        "Healthcare Appointment Management Platform API Documentation",
      contact: {
        name: "DocFlow Team",
        email: "rahmahamam521@gmail.com",
      },
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Development server",
      },
    ],
  },
  apis: ["./routes/*.js", "./swaggerDocs/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
