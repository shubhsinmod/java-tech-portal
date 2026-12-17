export type TechTrackId =
  | 'java'
  | 'react'
  | 'mysql'
  | 'jdbc'
  | 'hibernate'
  | 'springboot'
  | 'microservices'
  | 'system-design'

export type TechLevel = 'Foundation' | 'Intermediate' | 'Production'

export interface TechTopic {
  id: string
  trackId: TechTrackId
  group: string
  shortLabel: string
  title: string
  level: TechLevel
  summary: string
  definition: string
  keyPoints: string[]
  codeTitle: string
  codeExample: string
  codeOutput: string
  tools: string[]
}

export interface TechTrack {
  id: TechTrackId
  name: string
  tagline: string
  topics: TechTopic[]
}

export const TECH_TRACKS: TechTrack[] = [
  {
    id: 'java',
    name: 'Java',
    tagline: 'Core Java 21, OOP, Collections, Streams & Concurrency',
    topics: [
      {
        id: 'java-oop',
        trackId: 'java',
        group: 'Core Fundamentals',
        shortLabel: 'Core Java & OOP',
        title: 'Core Java 21 & OOP Mastery',
        level: 'Foundation',
        summary: 'Encapsulation, inheritance, polymorphism, Java 21 records, and sealed classes.',
        definition:
          'Java is a strongly-typed, object-oriented language running on the JVM. Using OOP principles (Encapsulation, Inheritance, Polymorphism, Abstraction) along with Java 21 Records and Sealed Classes, you model domain objects safely with compile-time guarantees.',
        keyPoints: [
          'Records eliminate boilerplate for immutable data carriers.',
          'Sealed interfaces restrict which classes can implement a contract.',
          'Pattern matching in switch expressions makes branching concise and exhaustive.',
        ],
        codeTitle: 'PaymentResult.java',
        codeExample: `public sealed interface PaymentResult permits PaymentResult.Success, PaymentResult.Failed {
    record Success(String txnId, double amount) implements PaymentResult {}
    record Failed(String reason) implements PaymentResult {}
}

String msg = switch (result) {
    case PaymentResult.Success s -> "Paid Rs." + s.amount() + " (" + s.txnId() + ")";
    case PaymentResult.Failed f  -> "Failed: " + f.reason();
};`,
        codeOutput: 'Paid Rs.1250.5 (UTR-90421)',
        tools: ['Java 21', 'Records', 'Sealed Types'],
      },
      {
        id: 'java-streams',
        trackId: 'java',
        group: 'Core Fundamentals',
        shortLabel: 'Collections & Streams',
        title: 'Collections, Generics & Streams API',
        level: 'Intermediate',
        summary: 'Declarative filtering, mapping, and grouping with Java Streams & Optional.',
        definition:
          'The Collections Framework provides List, Set, and Map implementations, while the Streams API processes sequences of elements in functional pipelines without mutating source data.',
        keyPoints: [
          'HashMap gives O(1) average lookup; ConcurrentHashMap is thread-safe.',
          'Streams execute lazily when a terminal operation like collect() is called.',
          'Optional<T> prevents NullPointerException by making absence explicit.',
        ],
        codeTitle: 'InvoiceStream.java',
        codeExample: `Map<String, Double> totals = invoices.stream()
    .filter(Invoice::verified)
    .collect(Collectors.groupingBy(
        Invoice::outlet,
        Collectors.summingDouble(Invoice::amount)
    ));`,
        codeOutput: '{CK Bangalore=750.0, E-City=420.0}',
        tools: ['Streams API', 'Lambdas', 'Collectors'],
      },
      {
        id: 'java-threads',
        trackId: 'java',
        group: 'Concurrency',
        shortLabel: 'Multithreading & Virtual Threads',
        title: 'Concurrency & Java 21 Virtual Threads',
        level: 'Production',
        summary: 'High-throughput async execution with ExecutorService and Virtual Threads.',
        definition:
          'Java Virtual Threads (Project Loom) are lightweight JVM-managed threads that allow blocking I/O code to scale to hundreds of thousands of concurrent tasks without exhausting OS threads.',
        keyPoints: [
          'Executors.newVirtualThreadPerTaskExecutor() creates a virtual thread per task.',
          'CompletableFuture composes non-blocking async pipelines cleanly.',
          'Always prefer immutable objects or ConcurrentHashMap for shared state.',
        ],
        codeTitle: 'VirtualThreadsDemo.java',
        codeExample: `try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    Future<String> res = executor.submit(() -> "Processed on " + Thread.currentThread());
    System.out.println(res.get());
}`,
        codeOutput: 'Processed on VirtualThread[#21]/runnable',
        tools: ['Virtual Threads', 'CompletableFuture', 'ExecutorService'],
      },
    ],
  },
  {
    id: 'react',
    name: 'React',
    tagline: 'Modern Component UI, Hooks, TypeScript & API Integration',
    topics: [
      {
        id: 'react-components',
        trackId: 'react',
        group: 'UI Architecture',
        shortLabel: 'Components & Props',
        title: 'Functional Components, JSX & Props',
        level: 'Foundation',
        summary: 'Building reusable, declarative UI blocks with TypeScript props.',
        definition:
          'React builds user interfaces from composable functions called Components. Each component receives typed props and returns JSX describing what the UI should look like for the current state.',
        keyPoints: [
          'Props flow one-way from parent to child, making data flow predictable.',
          'TypeScript interfaces catch missing or mistyped props at compile time.',
          'Keys on list items help React efficiently diff and update the DOM.',
        ],
        codeTitle: 'StatusBadge.tsx',
        codeExample: `interface StatusBadgeProps {
  status: 'Paid' | 'Pending' | 'Partial';
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={\`badge badge-\${status.toLowerCase()}\`}>{status}</span>;
}`,
        codeOutput: '<span class="badge badge-paid">Paid</span>',
        tools: ['React 19', 'TypeScript', 'JSX'],
      },
      {
        id: 'react-hooks',
        trackId: 'react',
        group: 'State & Effects',
        shortLabel: 'Hooks & API Fetching',
        title: 'useState, useEffect & Typed Fetch',
        level: 'Intermediate',
        summary: 'Managing local state, side effects, and REST API calls cleanly.',
        definition:
          'React Hooks (useState, useEffect, useMemo, useCallback) let functional components hold state, synchronize with external APIs, and memoize derived data.',
        keyPoints: [
          'useState triggers a re-render whenever state updates.',
          'useEffect runs side effects like fetching data from Spring Boot APIs.',
          'useMemo avoids recomputing filtered/sorted lists on unrelated renders.',
        ],
        codeTitle: 'useInvoices.ts',
        codeExample: `const [invoices, setInvoices] = useState<Invoice[]>([]);

useEffect(() => {
  fetch('/api/vendor/invoices')
    .then((r) => r.json())
    .then(setInvoices);
}, []);`,
        codeOutput: 'Loads and renders invoice rows on mount',
        tools: ['useState', 'useEffect', 'useMemo'],
      },
    ],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    tagline: 'Relational Schema Design, Joins, Indexing & Transactions',
    topics: [
      {
        id: 'mysql-joins',
        trackId: 'mysql',
        group: 'SQL & Querying',
        shortLabel: 'Joins & Aggregations',
        title: 'SQL Joins, GROUP BY & Subqueries',
        level: 'Foundation',
        summary: 'Combining normalized tables and computing summaries with SQL.',
        definition:
          'MySQL stores structured data across normalized tables linked by Primary and Foreign Keys. INNER JOIN, LEFT JOIN, and GROUP BY combine and aggregate rows efficiently in a single query.',
        keyPoints: [
          'INNER JOIN returns only matching rows; LEFT JOIN preserves all left-table rows.',
          'COALESCE / IFNULL safely handles NULL values in totals.',
          'Always filter with WHERE before grouping for better performance.',
        ],
        codeTitle: 'vendor_summary.sql',
        codeExample: `SELECT v.vendor_name, COUNT(pv.id) AS total_invoices, COALESCE(SUM(pv.total_price), 0) AS billed
FROM k_vendors v
LEFT JOIN k_purchase_vouchers pv ON pv.vendor_id = v.vendor_id
GROUP BY v.vendor_id, v.vendor_name
ORDER BY billed DESC;`,
        codeOutput: 'Nndi dairy | 12 | 48500.00',
        tools: ['MySQL 8', 'Joins', 'Aggregations'],
      },
      {
        id: 'mysql-indexes',
        trackId: 'mysql',
        group: 'Performance',
        shortLabel: 'Indexes & ACID',
        title: 'B-Tree Indexes, EXPLAIN & Transactions',
        level: 'Intermediate',
        summary: 'Speeding up lookups with composite indexes and guaranteeing ACID safety.',
        definition:
          'Indexes (B-Tree) allow MySQL to locate rows in O(log N) instead of scanning the entire table. Transactions (START TRANSACTION / COMMIT / ROLLBACK) ensure multi-step writes obey ACID properties.',
        keyPoints: [
          'Create composite indexes matching your most frequent WHERE + ORDER BY columns.',
          'Use EXPLAIN to verify queries use index seeks instead of full table scans.',
          'InnoDB row-level locking supports high concurrency without corrupting balances.',
        ],
        codeTitle: 'indexes_and_tx.sql',
        codeExample: `CREATE INDEX idx_payments_vendor_date
ON vc_vendor_payments (vendor_id, payment_date DESC);

START TRANSACTION;
INSERT INTO vc_vendor_payments (purchase_voucher_id, paid_amount) VALUES (28, 25.00);
UPDATE k_purchase_vouchers SET invoice_receipt_value = 25.00 WHERE purchase_voucher_id = 28;
COMMIT;`,
        codeOutput: 'Index created & atomic transaction committed',
        tools: ['B-Tree Index', 'InnoDB', 'EXPLAIN'],
      },
    ],
  },
  {
    id: 'jdbc',
    name: 'JDBC',
    tagline: 'Low-Level Java Database Connectivity & Connection Pooling',
    topics: [
      {
        id: 'jdbc-prepared',
        trackId: 'jdbc',
        group: 'Database Access',
        shortLabel: 'PreparedStatement CRUD',
        title: 'JDBC Connection & PreparedStatement',
        level: 'Foundation',
        summary: 'Executing parameterized SQL queries safely with try-with-resources.',
        definition:
          'JDBC (Java Database Connectivity) is the core Java API for connecting to relational databases. PreparedStatement binds parameters safely to prevent SQL Injection and automatically closes resources via try-with-resources.',
        keyPoints: [
          'Never concatenate user input into SQL strings; always use ? placeholders.',
          'PreparedStatement pre-compiles SQL on the database server.',
          'executeUpdate() returns affected row count; executeQuery() returns a ResultSet.',
        ],
        codeTitle: 'VendorDao.java',
        codeExample: `String sql = "INSERT INTO vc_vendor_payments (purchase_voucher_id, paid_amount) VALUES (?, ?)";
try (Connection conn = dataSource.getConnection();
     PreparedStatement ps = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
    ps.setLong(1, 28L);
    ps.setBigDecimal(2, new BigDecimal("25.00"));
    ps.executeUpdate();
}`,
        codeOutput: '1 row inserted with generated PaymentId',
        tools: ['JDBC 4.3', 'PreparedStatement', 'ResultSet'],
      },
      {
        id: 'jdbc-hikari',
        trackId: 'jdbc',
        group: 'Performance',
        shortLabel: 'HikariCP & Batching',
        title: 'Connection Pooling & Batch Inserts',
        level: 'Intermediate',
        summary: 'Reusing DB connections with HikariCP and batching bulk inserts.',
        definition:
          'Opening a new TCP/DB connection per request is slow. HikariCP maintains a fast pool of reusable connections, while addBatch()/executeBatch() sends hundreds of rows in one network round-trip.',
        keyPoints: [
          'HikariCP is the default high-performance pool in Spring Boot.',
          'Set maximumPoolSize based on CPU cores and DB capacity, not arbitrarily high.',
          'Disable autoCommit during batch inserts for 10x faster throughput.',
        ],
        codeTitle: 'BatchInsert.java',
        codeExample: `conn.setAutoCommit(false);
try (PreparedStatement ps = conn.prepareStatement(insertItemSql)) {
    for (var item : items) {
        ps.setInt(1, item.rmId());
        ps.setBigDecimal(2, item.qty());
        ps.addBatch();
    }
    ps.executeBatch();
    conn.commit();
}`,
        codeOutput: 'Inserted 50 line items in 1 network round-trip',
        tools: ['HikariCP', 'JDBC Batch', 'Transactions'],
      },
    ],
  },
  {
    id: 'hibernate',
    name: 'Hibernate',
    tagline: 'ORM Entity Mapping, Caching, JPQL & Spring Data JPA',
    topics: [
      {
        id: 'hibernate-entities',
        trackId: 'hibernate',
        group: 'ORM Mapping',
        shortLabel: 'Entities & Relationships',
        title: 'JPA Entities, @OneToMany & Lazy Loading',
        level: 'Intermediate',
        summary: 'Mapping Java domain classes to SQL tables with Hibernate.',
        definition:
          'Hibernate is an Object-Relational Mapping (ORM) framework implementing JPA. It maps Java classes (@Entity) to database tables (@Table) and manages dirty checking, relationships, and SQL generation automatically.',
        keyPoints: [
          'Use FetchType.LAZY on @OneToMany / @ManyToOne to avoid N+1 query explosions.',
          'Use @EntityGraph or JOIN FETCH when you intentionally need child items.',
          'Avoid exposing @Entity classes directly in REST responses; map to DTOs.',
        ],
        codeTitle: 'PurchaseVoucher.java',
        codeExample: `@Entity
@Table(name = "K_Purchase_Vouchers")
public class PurchaseVoucher {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long purchaseVoucherId;

    private String voucherNo;
    private BigDecimal totalPrice;

    @OneToMany(mappedBy = "voucher", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    private List<PurchaseItem> items = new ArrayList<>();
}`,
        codeOutput: 'Mapped K_Purchase_Vouchers <-> K_Purchases cleanly',
        tools: ['Hibernate 6', 'Jakarta JPA', 'ORM'],
      },
      {
        id: 'hibernate-repo',
        trackId: 'hibernate',
        group: 'Querying',
        shortLabel: 'Repositories & JPQL',
        title: 'Spring Data JPA Repositories & JPQL',
        level: 'Intermediate',
        summary: 'Writing clean repository queries, pagination, and projections.',
        definition:
          'Spring Data JPA generates repository implementations at runtime from interfaces. You can use derived method names, JPQL (@Query), and Pageable for zero-boilerplate pagination.',
        keyPoints: [
          'Derived methods like findByVendorIdOrderByIdDesc() require zero SQL.',
          'Interface projections select only needed columns instead of full entities.',
          'Pageable adds LIMIT/OFFSET and total count automatically.',
        ],
        codeTitle: 'VoucherRepository.java',
        codeExample: `public interface VoucherRepository extends JpaRepository<PurchaseVoucher, Long> {
    Page<PurchaseVoucher> findByVendorId(Integer vendorId, Pageable pageable);

    @Query("SELECT COALESCE(SUM(v.totalPrice), 0) FROM PurchaseVoucher v WHERE v.vendorId = :vid")
    BigDecimal getTotalBilled(@Param("vid") Integer vendorId);
}`,
        codeOutput: 'Page 0 of 10 rows + aggregated sum',
        tools: ['Spring Data JPA', 'JPQL', 'Pageable'],
      },
    ],
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    tagline: 'Enterprise REST APIs, Validation, Security & Actuator',
    topics: [
      {
        id: 'sb-rest',
        trackId: 'springboot',
        group: 'Web & APIs',
        shortLabel: 'REST Controllers & DTOs',
        title: 'Spring Boot 3 REST APIs & Validation',
        level: 'Intermediate',
        summary: 'Building clean layered APIs with @RestController, @Valid, and @RestControllerAdvice.',
        definition:
          'Spring Boot 3 eliminates XML configuration using smart auto-configuration and embedded Tomcat. Controllers handle HTTP routing, Services enforce business rules, and @RestControllerAdvice returns consistent JSON error responses.',
        keyPoints: [
          'Use constructor injection for required dependencies.',
          'Annotate request records with @NotBlank, @Positive, and @Valid.',
          'Return ResponseEntity with proper HTTP status codes (201, 400, 404).',
        ],
        codeTitle: 'PaymentController.java',
        codeExample: `@RestController
@RequestMapping("/api/vendor/payments")
public class PaymentController {
    private final PaymentService service;

    public PaymentController(PaymentService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<PaymentDto> record(@Valid @RequestBody RecordPaymentRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.recordPayment(req));
    }
}`,
        codeOutput: '201 Created -> PaymentDto JSON',
        tools: ['Spring Boot 3', 'Spring Web', 'Validation'],
      },
      {
        id: 'sb-security',
        trackId: 'springboot',
        group: 'Security',
        shortLabel: 'Spring Security & JWT',
        title: 'Stateless JWT Auth with Spring Security 6',
        level: 'Production',
        summary: 'Securing APIs with SecurityFilterChain, BCrypt, and Bearer JWT tokens.',
        definition:
          'Spring Security 6 uses a lambda-based SecurityFilterChain to enforce stateless JWT authentication. Users authenticate once to receive an access token and refresh cookie, and every API request is verified by a OncePerRequestFilter.',
        keyPoints: [
          'Disable session state with SessionCreationPolicy.STATELESS.',
          'Hash all passwords with BCryptPasswordEncoder.',
          'Permit /api/auth/** while protecting /api/vendor/** by role.',
        ],
        codeTitle: 'SecurityConfig.java',
        codeExample: `@Bean
SecurityFilterChain filterChain(HttpSecurity http, JwtFilter jwtFilter) throws Exception {
    return http.csrf(AbstractHttpConfigurer::disable)
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .authorizeHttpRequests(a -> a
            .requestMatchers("/api/auth/**").permitAll()
            .anyRequest().authenticated())
        .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
        .build();
}`,
        codeOutput: 'JWT verified -> SecurityContext populated',
        tools: ['Spring Security 6', 'JWT', 'BCrypt'],
      },
    ],
  },
  {
    id: 'microservices',
    name: 'Microservices',
    tagline: 'Distributed Services, API Gateway, Resilience & Docker',
    topics: [
      {
        id: 'ms-gateway',
        trackId: 'microservices',
        group: 'Architecture',
        shortLabel: 'API Gateway & Discovery',
        title: 'API Gateway, Eureka & Feign Clients',
        level: 'Production',
        summary: 'Routing requests, service discovery, and declarative inter-service calls.',
        definition:
          'Microservices split a monolith into independent services (Auth, Invoices, Payments). An API Gateway routes external traffic, validates JWTs at the edge, and forwards requests to registered services.',
        keyPoints: [
          'Each microservice owns its own schema/tables for loose coupling.',
          'OpenFeign lets services call each other using clean Java interfaces.',
          'Resilience4j circuit breakers prevent cascading failures when a downstream service is slow.',
        ],
        codeTitle: 'InvoiceClient.java',
        codeExample: `@FeignClient(name = "invoice-service")
public interface InvoiceClient {
    @GetMapping("/internal/vouchers/{id}")
    @CircuitBreaker(name = "invoiceCb", fallbackMethod = "fallbackVoucher")
    VoucherSummaryDto getVoucher(@PathVariable("id") Long id);
}`,
        codeOutput: 'Routes via Gateway -> invoice-service with circuit breaker',
        tools: ['Spring Cloud Gateway', 'OpenFeign', 'Resilience4j'],
      },
      {
        id: 'ms-docker',
        trackId: 'microservices',
        group: 'Containers',
        shortLabel: 'Docker & Compose',
        title: 'Containerizing Java + React with Docker',
        level: 'Production',
        summary: 'Multi-stage Dockerfiles and local orchestration with Docker Compose.',
        definition:
          'Docker packages your Spring Boot JAR and React bundle with exact runtime dependencies so the app runs identically on developer laptops, staging, and cloud Kubernetes clusters.',
        keyPoints: [
          'Multi-stage builds compile in Maven/JDK and copy only the JAR to JRE-alpine.',
          'Expose /actuator/health for container health checks.',
          'Docker Compose wires Backend, React UI, MySQL, and Redis in one command.',
        ],
        codeTitle: 'Dockerfile',
        codeExample: `FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY . .
RUN mvn -q -DskipTests package

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]`,
        codeOutput: 'Container running on :8080',
        tools: ['Docker', 'Docker Compose', 'Actuator'],
      },
    ],
  },
  {
    id: 'system-design',
    name: 'System Design',
    tagline: 'Scalability, Caching, Load Balancing & High Availability',
    topics: [
      {
        id: 'sd-caching',
        trackId: 'system-design',
        group: 'Scalability',
        shortLabel: 'Load Balancing & Redis Cache',
        title: 'Load Balancing, CDN & Redis Caching',
        level: 'Production',
        summary: 'Scaling read-heavy traffic with horizontal replicas and Cache-Aside.',
        definition:
          'System Design focuses on keeping applications fast, reliable, and scalable under high load. Load balancers distribute traffic across stateless app instances, while Redis caches hot reads in memory to protect the database.',
        keyPoints: [
          'Cache-Aside: check Redis first; on miss, read DB, store in Redis with TTL, and return.',
          'Stateless JWT services scale horizontally behind Nginx / ALB.',
          'Always set a TTL on cached keys and invalidate on writes.',
        ],
        codeTitle: 'CacheAsideService.java',
        codeExample: `public VendorProfile getProfile(int vendorId) {
    String key = "vendor:profile:" + vendorId;
    VendorProfile cached = redis.get(key);
    if (cached != null) return cached;

    VendorProfile dbProfile = repo.findById(vendorId).orElseThrow();
    redis.set(key, dbProfile, Duration.ofMinutes(15));
    return dbProfile;
}`,
        codeOutput: 'Cache HIT < 2ms vs DB query ~25ms',
        tools: ['Redis', 'Load Balancer', 'CDN'],
      },
      {
        id: 'sd-rate-limit',
        trackId: 'system-design',
        group: 'Reliability',
        shortLabel: 'Rate Limiting & Sharding',
        title: 'Rate Limiting, Read Replicas & Sharding',
        level: 'Production',
        summary: 'Protecting APIs from traffic spikes and scaling large databases.',
        definition:
          'Rate limiting (Token Bucket / Sliding Window) protects backend services from abuse and traffic spikes. Read replicas offload analytics queries from the primary DB, while sharding partitions huge tables across multiple nodes.',
        keyPoints: [
          'Use Redis atomic counters or Token Bucket at the API Gateway for rate limiting.',
          'Route writes to Primary DB and heavy dashboard reads to Read Replicas.',
          'Use Idempotency Keys on payment endpoints to prevent duplicate charges on retries.',
        ],
        codeTitle: 'IdempotentPayment.txt',
        codeExample: `POST /api/vendor/payments
Headers:
  Authorization: Bearer <jwt>
  Idempotency-Key: pay-28-20261217-01

Flow:
1. Gateway checks Token Bucket (e.g. 100 req/min per vendor)
2. Service checks Idempotency-Key in Redis/DB -> prevents double payment`,
        codeOutput: '429 Too Many Requests if limit exceeded | Safe retry on network drop',
        tools: ['Token Bucket', 'Read Replicas', 'Idempotency'],
      },
    ],
  },
]

export const ALL_TOPICS: TechTopic[] = TECH_TRACKS.flatMap((t) => t.topics)
