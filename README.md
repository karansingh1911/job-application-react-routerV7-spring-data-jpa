# Job Application – Spring Boot REST API

This is the **backend REST API** for the Job Application project, built using **Spring Boot** and **Spring Data JPA**.

The API provides full **CRUD functionality** for managing job postings and is designed to be consumed by a **React (Vite) frontend**.

---

## 🧱 Tech Stack

- **Java**
- **Spring Boot**
- **Spring Web (REST)**
- **Spring Data JPA**
- **Hibernate**
- **H2 / MySQL (configurable)**
- **Maven**

---

## 🏗️ Architecture (Layered Design)

```
Controller  →  Service  →  Repository  →  Database
```

- **Controller**: Handles HTTP requests
- **Service**: Contains business logic
- **Repository**: Handles database operations using JPA

---

## 📁 Project Structure

```
springBootRest/
│
├── controller/
│   └── JobRestController.java
│
├── service/
│   └── JobService.java
│
├── repository/
│   └── Repo.java
│
├── model/
│   └── Job.java
│
├── resources/
│   └── application.properties
│
└── SpringBootRestApplication.java
```

---

## 🌐 REST Endpoints

### 🔹 Get All Jobs

```
GET /jobs
```

Returns a list of all job postings.

---

### 🔹 Get Job by ID

```
GET /job/{jobId}
```

Returns a single job by its ID.

---

### 🔹 Create New Job

```
POST /job
```

Request Body:

```json
{
  "jobId": 11,
  "jobName": "Software Engineer",
  "jobDescription": "Develop backend services",
  "jobExperienceRequired": "2 years",
  "jobTechStack": ["Java", "Spring Boot"]
}
```

---

### 🔹 Update Existing Job

```
PUT /job
```

Updates a job if it already exists.

---

### 🔹 Delete Job

```
DELETE /job/{jobId}
```

Deletes a job by ID.

---

### 🔹 Search Jobs

```
GET /jobs/search/{keyword}
```

Searches jobs by **name or description** (case-insensitive).

---

### 🔹 Load Sample Data

```
GET /load
```

Loads predefined job records into the database.

---

## 🔌 CORS Configuration

The API is configured to allow requests from the React frontend:

```java
@CrossOrigin(origins = "http://localhost:5173")
```

This enables smooth frontend–backend communication during development.

---

## 🧠 Key Spring Concepts Used

- `@RestController`
- `@Service`
- `@Repository`
- `@Autowired` (Dependency Injection)
- `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`
- `@RequestBody`, `@PathVariable`
- Spring Data JPA query methods

---

## 🗄️ Repository Layer

The repository extends `JpaRepository`:

```java
public interface Repo extends JpaRepository<Job, Integer>
```

Custom query method:

```java
List<Job> findByJobNameContainingIgnoreCaseOrJobDescriptionContainingIgnoreCase(
    String jobName, String jobDescription
);
```

---

## 🗄️ Database Configuration (PostgreSQL)

This project uses **PostgreSQL** as the relational database for persisting job data via **Spring Data JPA**.

### 📌 PostgreSQL Properties

```properties
spring.datasource.url=jdbc:postgresql://localhost:5434/JobDataBase
spring.datasource.username=postgres
spring.datasource.password=Champ@1911
spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.show-sql=true
```

### 🧠 What Each Property Means

- **spring.datasource.url** → PostgreSQL connection URL

  - `5434` → PostgreSQL port
  - `JobDataBase` → Database name

- **spring.datasource.username / password** → Database credentials

- **driver-class-name** → PostgreSQL JDBC driver

- **ddl-auto=update** → Automatically updates database schema based on entity changes

- **PostgreSQLDialect** → Optimizes SQL generation for PostgreSQL

- **show-sql=true** → Logs SQL queries in the console (useful for learning)

---

### 🛠️ PostgreSQL Setup Steps

1. Install PostgreSQL
2. Create database:

```sql
CREATE DATABASE JobDataBase;
```

3. Ensure PostgreSQL is running on port `5434`
4. Update credentials if needed in `application.properties`

---

### 📋 Tables & Persistence

- Tables are created automatically using **Hibernate**
- Entity classes annotated with `@Entity` map directly to tables
- Data persists even after application restarts

---

## ▶️ How to Run

1. Clone the repository
2. Open in IDE (IntelliJ / Eclipse)
3. Configure database in `application.properties`
4. Run the Spring Boot application
5. API runs at:

```
http://localhost:8080
```

---

## 🎯 Learning Objectives

✔ Build REST APIs using Spring Boot
✔ Understand Controller–Service–Repository pattern
✔ Use Spring Data JPA
✔ Implement CRUD operations
✔ Integrate backend with React frontend

---

# Job Application – React (Vite) Frontend

This is the **frontend UI** for the Job Application project, built using **React + Vite** and connected to a **Spring Boot (Spring Data JPA) backend** via REST APIs.

The application provides a clean UI for performing **CRUD operations on jobs** such as creating, viewing, editing, and deleting job postings.

---

## 🧱 Tech Stack

- **React 19**
- **Vite** (Fast build tool)
- **React Router DOM- V7** (Client-side routing)
- **Fetch** (API communication)
- **Tailwind CSS** (Styling)
- **JSON Server** (Mock server for local testing)

---

## 📁 Project Structure

```
frontend/
│
├── src/
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Jobs.jsx
│   │   └── Searchbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── JobsPage.jsx
│   │   ├── PostJobPage.jsx
│   │   ├── EditJobPage.jsx
│   │   └── SuccessPage.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── db.json (optional – for json-server)
├── package.json
└── vite.config.js
```

---

## 🔁 Application Flow (UI Perspective)

- `App.jsx` holds the **global job state** using `useState`
- Routing is handled using **React Router**
- Each page consumes REST APIs exposed by the Spring Boot backend
- CRUD operations update UI state after API responses

```jsx
const [jobs, setJobs] = useState([]);
```

---

## 🛣️ Routes

| Route       | Component   | Description                    |
| ----------- | ----------- | ------------------------------ |
| `/`         | Home        | Landing page with job listings |
| `/home`     | Home        | Same as root route             |
| `/jobs`     | JobsPage    | View all jobs                  |
| `/job`      | PostJobPage | Add a new job                  |
| `/edit/:id` | EditJobPage | Edit an existing job           |
| `/success`  | SuccessPage | Success confirmation           |

---

## 🔌 Backend Integration

- Frontend consumes APIs built using **Spring Boot + Spring Data JPA**
- Fetch is used for HTTP requests
- Job data is fetched, created, updated, and deleted via REST endpoints

Example:

```js
fetch("http://localhost:8080/jobs");
```

---

## 🧠 Key Concepts Used

- React Hooks (`useState`, `useEffect`)
- Client-side routing with React Router
- Controlled forms
- REST API integration
- Conditional rendering
- State lifting

---

## 🖼️ UI Screenshots

---

### 🏠 Home Page

![Home Page](backend/src/main/resources/static/HomePage.png)

---

### 📋 Jobs List Page

![Jobs Page](backend/src/main/resources/static/AllJobs.png)

---

### ➕ Post Job Page

![Post Job](backend/src/main/resources/static/PostJob.png)

---
### ✏️ Edit Job Page

![Edit Job](backend/src/main/resources/static/EditJob.png)


---

