import { JAVA_CURRICULUM_TOPICS } from './javaCurriculum'
import { JDBC_CURRICULUM_TOPICS } from './jdbcCurriculum'
import { MYSQL_CURRICULUM_TOPICS } from './mysqlCurriculum'
import { REACT_CURRICULUM_TOPICS } from './reactCurriculum'
import { SPRINGBOOT_CURRICULUM_TOPICS } from './springBootCurriculum'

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
    tagline: 'Complete 12-Level Java Curriculum (Fundamentals to Pro-Level & Design Patterns)',
    topics: JAVA_CURRICULUM_TOPICS,
  },
  {
    id: 'react',
    name: 'React',
    tagline: 'Complete 10-Phase React Curriculum (Fundamentals to Testing, Security & Deployment)',
    topics: REACT_CURRICULUM_TOPICS,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    tagline: 'Complete 12-Phase MySQL Curriculum (Fundamentals to Performance, Replication & Security)',
    topics: MYSQL_CURRICULUM_TOPICS,
  },
  {
    id: 'jdbc',
    name: 'JDBC',
    tagline: 'Complete 12-Phase JDBC Curriculum (Fundamentals to Pooling, Security & DAO Architecture)',
    topics: JDBC_CURRICULUM_TOPICS,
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
    tagline: 'Enterprise REST APIs, Data JPA, Security, Testing & Production',
    topics: SPRINGBOOT_CURRICULUM_TOPICS,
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
