import { buildSbPhase } from './shared'
import type { TechTopic } from '../technologies'

export const SB_P11_TO_P14: TechTopic[] = [
  ...buildSbPhase(11, 'Phase 11: Spring Boot Transactions & Performance', 'Production', [
    [
      'Transaction Management',
      'Transaction Management in Spring Boot',
      'Transaction management ensures a sequence of database operations executes as an atomic unit—either all changes commit together or all roll back on failure.',
      ['Spring provides declarative (@Transactional) and programmatic (TransactionTemplate) transactions.', 'Guarantees ACID properties across multi-table writes.', 'Keep transactions as short as possible; avoid HTTP calls or file I/O inside a DB transaction.'],
      `@Service
public class TransferService {
    @Transactional
    public void transfer(Long fromId, Long toId, BigDecimal amount) {
        accountRepo.debit(fromId, amount);
        accountRepo.credit(toId, amount); // Rolls back debit if this fails
    }
}`,
      `Both debit and credit commit atomically or both roll back`,
      ['Transactions', 'ACID'],
    ],
    [
      '@Transactional',
      '@Transactional Annotation',
      '@Transactional wraps a service method or class in a database transaction managed by PlatformTransactionManager via a Spring AOP proxy.',
      ['Must be placed on public methods called from another bean (self-invocation bypasses proxy).', 'Defaults to Propagation.REQUIRED and rolls back on unchecked RuntimeException/Error.', 'Use readOnly = true on query methods for performance optimization.'],
      `@Transactional
public Order placeOrder(OrderRequest req) {
    Order order = orderRepo.save(Order.from(req));
    inventoryService.reserveStock(req.items());
    return order;
}`,
      `Proxy begins transaction before placeOrder() and commits on normal return`,
      ['@Transactional', 'AOP Proxy'],
    ],
    [
      'Transaction Propagation',
      'Transaction Propagation Behavior',
      'Propagation defines how a @Transactional method behaves when called by another method that already has (or does not have) an active transaction.',
      ['7 propagation levels: REQUIRED, REQUIRES_NEW, SUPPORTS, NOT_SUPPORTED, MANDATORY, NEVER, NESTED.', 'REQUIRED is the default and covers 90% of business use cases.', 'Requires calling across distinct Spring beans so the proxy intercepts the call.'],
      `@Transactional(propagation = Propagation.REQUIRES_NEW)
public void saveAuditLog(String action) {
    auditRepo.save(new AuditLog(action));
}`,
      `Audit log commits independently even if the outer business transaction rolls back`,
      ['Propagation', '@Transactional'],
    ],
    [
      'REQUIRED',
      'Propagation.REQUIRED',
      'REQUIRED (default) joins the caller’s existing transaction if one exists, or starts a brand-new transaction if none is active.',
      ['Most common setting for service methods.', 'If any participating method throws an unchecked exception, the entire shared transaction is marked rollback-only.', 'Ensures parent and child writes share the same atomic commit boundary.'],
      `@Transactional(propagation = Propagation.REQUIRED)
public void updateInventory(Long skuId, int qty) {
    // Participates in caller's transaction, or starts one if called standalone
}`,
      `Joins existing TX when called from OrderService; creates new TX otherwise`,
      ['REQUIRED', 'Propagation'],
    ],
    [
      'REQUIRES_NEW',
      'Propagation.REQUIRES_NEW',
      'REQUIRES_NEW suspends any active outer transaction and always starts a completely independent new transaction with its own DB connection.',
      ['Ideal for audit logs, payment attempt logs, or notification records that must persist even if the outer transaction fails.', 'Watch out for connection pool exhaustion (holds 2 connections simultaneously) and deadlocks on shared rows.', 'Outer transaction resumes after inner transaction commits/rolls back.'],
      `@Transactional(propagation = Propagation.REQUIRES_NEW)
public void recordPaymentAttempt(PaymentAttempt attempt) {
    attemptRepo.save(attempt);
}`,
      `Payment attempt stays committed even if outer order creation fails`,
      ['REQUIRES_NEW', 'Audit Logging'],
    ],
    [
      'SUPPORTS',
      'Propagation.SUPPORTS',
      'SUPPORTS executes within the caller’s active transaction if one exists, or runs non-transactionally if no transaction is active.',
      ['Useful for read-only utility lookups that work fine with or without an enclosing transaction.', 'Does not start a new transaction on its own.', 'Lazy loading still requires an active persistence context if entities are returned.'],
      `@Transactional(propagation = Propagation.SUPPORTS, readOnly = true)
public Optional<CurrencyRate> getRate(String code) {
    return rateRepo.findByCode(code);
}`,
      `Uses caller TX if present; otherwise runs single auto-commit query`,
      ['SUPPORTS', 'Propagation'],
    ],
    [
      'NOT_SUPPORTED',
      'Propagation.NOT_SUPPORTED',
      'NOT_SUPPORTED suspends any active outer transaction and runs the method without a transaction.',
      ['Useful for calling slow external APIs, sending emails, or running non-transactional reports inside a flow.', 'Frees or suspends the transactional DB lock scope during non-DB work.', 'Remember the outer TX still holds its own connection until it finishes.'],
      `@Transactional(propagation = Propagation.NOT_SUPPORTED)
public String fetchExternalQuote(String sku) {
    return restClient.get().uri("/quotes/" + sku).retrieve().body(String.class);
}`,
      `Runs HTTP call outside any database transaction`,
      ['NOT_SUPPORTED', 'Propagation'],
    ],
    [
      'MANDATORY',
      'Propagation.MANDATORY',
      'MANDATORY requires an active transaction from the caller and throws IllegalTransactionStateException if called without one.',
      ['Enforces architectural invariants on internal helper services that must never run standalone.', 'Prevents accidental auto-commit partial writes.', 'Guarantees a rollback boundary already exists above the method.'],
      `@Transactional(propagation = Propagation.MANDATORY)
public void appendLedgerEntry(LedgerEntry entry) {
    ledgerRepo.save(entry);
}`,
      `Throws IllegalTransactionStateException if caller has no @Transactional`,
      ['MANDATORY', 'Propagation'],
    ],
    [
      'NEVER',
      'Propagation.NEVER',
      'NEVER enforces that the method must NOT run inside an active transaction, throwing IllegalTransactionStateException if one exists.',
      ['Protects long-running non-DB operations or DDL/admin utilities from accidentally running inside a transaction.', 'Opposite of MANDATORY.', 'Rarely needed, mostly for strict guardrails.'],
      `@Transactional(propagation = Propagation.NEVER)
public void runHeavyBatchReport() {
    // Must never be called inside a live DB transaction
}`,
      `Throws IllegalTransactionStateException if called from a @Transactional method`,
      ['NEVER', 'Propagation'],
    ],
    [
      'Transaction Isolation',
      'Transaction Isolation Levels',
      'Isolation levels control how concurrent transactions see each other’s uncommitted or committed changes, balancing data consistency against concurrency.',
      ['Addresses concurrency anomalies: Dirty Read, Non-Repeatable Read, and Phantom Read.', 'Configured via @Transactional(isolation = Isolation....).', 'Higher isolation reduces concurrency and increases lock contention.'],
      `@Transactional(isolation = Isolation.REPEATABLE_READ)
public BigDecimal calculateMonthlyTotal(Long accountId) {
    return ledgerRepo.sumForAccount(accountId);
}`,
      `Transaction runs at database REPEATABLE_READ isolation level`,
      ['Isolation', 'Concurrency'],
    ],
    [
      'READ_COMMITTED',
      'Isolation.READ_COMMITTED',
      'READ_COMMITTED ensures a transaction only reads data committed by other transactions, preventing Dirty Reads.',
      ['Default isolation level in PostgreSQL, Oracle, and SQL Server.', 'Non-repeatable reads and phantom reads are still possible if another TX commits between two SELECTs.', 'Best general-purpose balance between throughput and safety.'],
      `@Transactional(isolation = Isolation.READ_COMMITTED)
public AccountDto getBalance(Long id) {
    return accountRepo.findById(id).map(AccountDto::from).orElseThrow();
}`,
      `Never reads uncommitted dirty writes from concurrent transactions`,
      ['READ_COMMITTED', 'Isolation'],
    ],
    [
      'REPEATABLE_READ',
      'Isolation.REPEATABLE_READ',
      'REPEATABLE_READ guarantees that reading the same row multiple times within a transaction always returns the same values, preventing Dirty Reads and Non-Repeatable Reads.',
      ['Default isolation level in MySQL InnoDB (MVCC snapshot).', 'Ideal for financial calculations or reports reading the same rows repeatedly.', 'In InnoDB, gap locks also prevent most phantom reads.'],
      `@Transactional(isolation = Isolation.REPEATABLE_READ)
public InvoiceSummary generateSnapshot(Long invoiceId) {
    // Multiple reads see consistent snapshot
    return invoiceRepo.buildSummary(invoiceId);
}`,
      `Repeated queries in the same TX see identical row snapshots`,
      ['REPEATABLE_READ', 'InnoDB'],
    ],
    [
      'SERIALIZABLE',
      'Isolation.SERIALIZABLE',
      'SERIALIZABLE is the strictest isolation level, executing transactions as if they ran one after another sequentially, preventing Dirty, Non-Repeatable, and Phantom Reads.',
      ['Uses range locks or strict conflict detection.', 'Lowest throughput; can cause frequent serialization failures requiring retries.', 'Reserve only for critical race-sensitive operations like double-spend checks.'],
      `@Transactional(isolation = Isolation.SERIALIZABLE)
public void claimUniqueCoupon(String code, Long userId) {
    // Strictly serialized execution
}`,
      `Prevents phantom reads at the cost of higher lock contention`,
      ['SERIALIZABLE', 'Isolation'],
    ],
    [
      'Transaction Rollback',
      'Transaction Rollback Rules',
      'By default, Spring rolls back a transaction on unchecked exceptions (RuntimeException and Error), but commits on checked exceptions unless configured with rollbackFor.',
      ['Always set rollbackFor = Exception.class if your method throws checked exceptions that should abort the transaction.', 'noRollbackFor = ... lets you keep DB changes even when a specific non-fatal exception is thrown.', 'Never catch and swallow RuntimeException inside a @Transactional method if you expect a rollback.'],
      `@Transactional(rollbackFor = Exception.class)
public void importCsv(Path file) throws IOException {
    // Rolls back even if IOException (checked) is thrown
}`,
      `Rolls back all DB inserts on both RuntimeException and IOException`,
      ['rollbackFor', 'noRollbackFor'],
    ],
    [
      'Read-Only Transactions',
      'Read-Only Transactions (readOnly = true)',
      'Setting @Transactional(readOnly = true) tells Spring and Hibernate that no writes will occur, skipping dirty checking and enabling read-replica routing optimizations.',
      ['Hibernate disables snapshot comparison (dirty checking) and sets FlushMode.MANUAL.', 'Database drivers/JDBC can route readOnly connections to read replicas.', 'Apply at class level on query services, and override with @Transactional on write methods.'],
      `@Service
@Transactional(readOnly = true)
public class CatalogQueryService {
    public List<ProductDto> search(String q) {
        return productRepo.search(q);
    }

    @Transactional // overrides readOnly = false for writes
    public Product create(Product p) { return productRepo.save(p); }
}`,
      `Skips Hibernate dirty checking for faster read queries`,
      ['readOnly', 'Performance'],
    ],
    [
      'Database Connection Pooling',
      'Database Connection Pooling',
      'Connection pooling maintains a warm cache of reusable TCP/JDBC database connections so requests borrow and return connections in microseconds instead of opening new ones.',
      ['Creating a raw JDBC connection per request takes 20–100ms (TCP + auth + TLS).', 'Pool size should stay relatively small (often 10–30 per instance, based on DB CPU cores).', 'Spring Boot auto-configures a DataSource connection pool for you.'],
      `# Borrowed from pool in <1ms, returned on Connection.close()
spring.datasource.hikari.maximum-pool-size=15
spring.datasource.hikari.minimum-idle=5`,
      `Maintains 5–15 warm JDBC connections shared across threads`,
      ['Connection Pool', 'DataSource'],
    ],
    [
      'HikariCP',
      'HikariCP Connection Pool',
      'HikariCP is the ultra-fast, lightweight default JDBC connection pool in Spring Boot.',
      ['Zero-overhead bytecode and concurrent collection design.', 'Important settings: maximum-pool-size, connection-timeout (30s default), max-lifetime (30m, set shorter than DB wait_timeout), leak-detection-threshold.', 'Monitor active/idle/pending connections via Spring Boot Actuator metrics.'],
      `spring.datasource.hikari.pool-name=VendorConnectPool
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.connection-timeout=20000
spring.datasource.hikari.leak-detection-threshold=5000`,
      `HikariPool-1 - Starting... HikariPool-1 - Start completed.`,
      ['HikariCP', 'Pooling'],
    ],
    [
      'Lazy Loading Optimization',
      'Lazy Loading Optimization',
      'Optimizing lazy loading ensures associations are never fetched unnecessarily, while still loading required graphs in a single query using JOIN FETCH or @EntityGraph.',
      ['Disable spring.jpa.open-in-view=false in production so DB connections are not held open during JSON serialization.', 'Always set @ManyToOne(fetch = FetchType.LAZY) and @OneToOne(fetch = FetchType.LAZY).', 'Return DTOs from services instead of exposing lazy-proxied entities to controllers.'],
      `spring.jpa.open-in-view=false`,
      `Releases DB connection immediately when @Transactional service returns`,
      ['OSIV', 'FetchType.LAZY', 'DTO'],
    ],
    [
      'N+1 Query Optimization',
      'N+1 Query Optimization Techniques',
      'Eliminate N+1 queries by inspecting Hibernate SQL logs/statistics and replacing per-row lazy fetches with JOIN FETCH, @EntityGraph, @BatchSize, or DTO projections.',
      ['Enable spring.jpa.properties.hibernate.generate_statistics=true in dev/test to spot N+1 queries.', 'Never paginate in memory after a collection JOIN FETCH (HHH90003004) — fetch IDs first or use @BatchSize.', 'DTO projections select only needed columns directly via SQL/JPQL.'],
      `// 2-step approach for paginated parent + children:
Page<Long> ids = orderRepo.findOrderIds(pageable);
List<Order> orders = orderRepo.findWithItemsByIdIn(ids.getContent());`,
      `Executes exactly 2 queries regardless of page size, with accurate SQL LIMIT/OFFSET`,
      ['N+1', 'BatchSize', 'JOIN FETCH'],
    ],
    [
      'Query Optimization',
      'SQL & JPA Query Optimization',
      'Query optimization reduces latency and DB CPU by selecting only needed columns, indexing filter/join columns, and avoiding unnecessary entity hydration.',
      ['Use interface or record DTO projections for read-heavy endpoints.', 'Inspect slow SQL with EXPLAIN / EXPLAIN ANALYZE.', 'Use keyset (cursor) pagination for very deep offsets.'],
      `public interface OrderSummaryView {
    Long getId();
    String getVoucherNo();
    BigDecimal getTotalPrice();
}`,
      `Hibernate selects only 3 columns instead of SELECT *`,
      ['Projections', 'EXPLAIN', 'Indexes'],
    ],
    [
      'Hibernate Caching',
      'Hibernate Caching Overview',
      'Hibernate provides two caching layers: a mandatory First-Level Cache (Session/EntityManager) and an optional Second-Level Cache (SessionFactory) shared across requests.',
      ['First-Level Cache lives per transaction/EntityManager.', 'Second-Level Cache lives across transactions and optionally across cluster nodes (Redis/EhCache).', 'Query Cache can also cache JPQL result IDs alongside L2 cache.'],
      `// L1 cache is always active per transaction
// L2 cache requires explicit provider & @Cacheable entity config`,
      `Reduces repeated primary-key lookups within and across requests`,
      ['Hibernate Cache', 'L1', 'L2'],
    ],
    [
      'First-Level Cache',
      'Hibernate First-Level Cache (L1)',
      'The First-Level Cache is built into every JPA EntityManager / Hibernate Session and caches entities by primary key for the duration of a single transaction.',
      ['Calling findById(1L) twice in the same @Transactional method executes only 1 SQL SELECT.', 'Guarantees repeatable reads for managed entity identity within the session.', 'Cleared automatically when the transaction closes (or via em.clear()).'],
      `@Transactional
public void demoL1Cache() {
    Product p1 = productRepo.findById(1L).orElseThrow(); // Hits DB
    Product p2 = productRepo.findById(1L).orElseThrow(); // Served from L1 cache!
    System.out.println(p1 == p2); // true
}`,
      `true (only 1 SELECT query executed)`,
      ['First-Level Cache', 'EntityManager'],
    ],
    [
      'Second-Level Cache',
      'Hibernate Second-Level Cache (L2)',
      'The Second-Level Cache is a shared cache at the EntityManagerFactory level that stores entity state across multiple transactions and HTTP requests.',
      ['Best for mostly-read reference data (Countries, Categories, TaxRates).', 'Enabled via spring.jpa.properties.hibernate.cache.use_second_level_cache=true and @org.hibernate.annotations.Cache.', 'Requires a cache region factory such as JCache (EhCache/Caffeine) or Redisson.'],
      `@Entity
@Cacheable
@org.hibernate.annotations.Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
public class TaxRate {
    @Id private Long id;
    private String code;
    private BigDecimal rate;
}`,
      `Subsequent requests for TaxRate#1 read from L2 cache without hitting DB`,
      ['Second-Level Cache', 'CacheConcurrencyStrategy'],
    ],
  ]),
  ...buildSbPhase(12, 'Phase 12: Spring Boot Testing', 'Production', [
    [
      'Unit Testing',
      'Unit Testing in Spring Boot',
      'Unit tests verify a single class (usually a @Service or utility) in complete isolation by mocking its dependencies, running in milliseconds without starting Spring.',
      ['Fastest feedback loop — no Spring context, no database, no Tomcat.', 'Follows Arrange-Act-Assert (Given-When-Then) structure.', 'Use JUnit 5 + Mockito (@ExtendWith(MockitoExtension.class)).'],
      `@ExtendWith(MockitoExtension.class)
class PriceCalculatorTest {
    @Test
    void calculatesTotalWithTax() {
        var calc = new PriceCalculator();
        assertEquals(new BigDecimal("118.00"), calc.withGst(new BigDecimal("100.00"), 18));
    }
}`,
      `Tests run: 1, Failures: 0 (12 ms)`,
      ['Unit Testing', 'JUnit 5'],
    ],
    [
      'Integration Testing',
      'Integration Testing in Spring Boot',
      'Integration tests verify that multiple layers (Controller, Service, Repository, Security, Database) work together properly inside a real Spring ApplicationContext.',
      ['Use Testcontainers (real MySQL/Postgres Docker) or H2 for repository/full-stack tests.', 'Slower than unit tests, so keep them focused on critical end-to-end flows.', 'Supports @SpringBootTest, @WebMvcTest, and @DataJpaTest slices.'],
      `@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class OrderFlowIntegrationTest {
    @Autowired TestRestTemplate rest;

    @Test
    void healthCheckReturnsUp() {
        assertEquals(HttpStatus.OK, rest.getForEntity("/actuator/health", String.class).getStatusCode());
    }
}`,
      `Full Spring context started on random port and verified /actuator/health`,
      ['Integration Testing', 'Testcontainers'],
    ],
    [
      'JUnit 5',
      'JUnit 5 (Jupiter)',
      'JUnit 5 is the modern testing framework bundled in spring-boot-starter-test, providing @Test, @BeforeEach, @ParameterizedTest, and rich assertions.',
      ['Use org.junit.jupiter.api.Test (not legacy JUnit 4 org.junit.Test).', 'Supports @DisplayName for readable test reports and assertThrows() for exceptions.', 'Supports @ParameterizedTest with @CsvSource or @ValueSource.'],
      `@ParameterizedTest
@ValueSource(strings = {"admin@test.com", "vendor@co.in"})
void validEmailsPass(String email) {
    assertTrue(validator.isValidEmail(email));
}`,
      `Runs test once for each email in @ValueSource`,
      ['JUnit 5', '@ParameterizedTest'],
    ],
    [
      'Mockito',
      'Mockito Mocking Framework',
      'Mockito creates test doubles (mocks) for dependencies like repositories or external clients, letting you stub return values (when/thenReturn) and verify interactions.',
      ['Bundled with spring-boot-starter-test.', 'Stub behavior with when(repo.findById(1L)).thenReturn(Optional.of(item)).', 'Verify calls with verify(repo, times(1)).save(any()).'],
      `when(userRepo.findById(1L)).thenReturn(Optional.of(new User("Asha")));
UserDto dto = userService.getUser(1L);
assertEquals("Asha", dto.name());
verify(userRepo).findById(1L);`,
      `Verifies UserService logic without touching any database`,
      ['Mockito', 'Stubbing'],
    ],
    [
      '@SpringBootTest',
      '@SpringBootTest Annotation',
      '@SpringBootTest boots the complete Spring Boot ApplicationContext for end-to-end integration tests.',
      ['Use webEnvironment = RANDOM_PORT or MOCK depending on whether you use TestRestTemplate/WebTestClient or MockMvc.', 'Spring caches the context across tests with identical configurations for speed.', 'Prefer lighter slices (@WebMvcTest, @DataJpaTest) when testing a single layer.'],
      `@SpringBootTest
@ActiveProfiles("test")
class ApplicationContextTest {
    @Autowired ApplicationContext ctx;

    @Test
    void contextLoads() {
        assertNotNull(ctx);
    }
}`,
      `Verifies all beans, properties, and wiring load cleanly`,
      ['@SpringBootTest', 'Integration Test'],
    ],
    [
      '@WebMvcTest',
      '@WebMvcTest Slice',
      '@WebMvcTest loads only the web MVC layer (controllers, filters, @RestControllerAdvice, Jackson) without booting JPA repositories or services.',
      ['Target a specific controller: @WebMvcTest(OrderController.class).', 'Mock service dependencies using @MockitoBean (or @MockBean in older Boot).', 'Very fast for testing routing, JSON serialization, @Valid errors, and security rules.'],
      `@WebMvcTest(ProductController.class)
class ProductControllerTest {
    @Autowired MockMvc mockMvc;
    @MockitoBean ProductService productService;

    @Test
    void returns400WhenNameBlank() throws Exception {
        mockMvc.perform(post("/api/products")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\\"name\\":\\"\\"}"))
            .andExpect(status().isBadRequest());
    }
}`,
      `Tests controller validation in <500ms without DB`,
      ['@WebMvcTest', 'MockMvc'],
    ],
    [
      '@DataJpaTest',
      '@DataJpaTest Slice',
      '@DataJpaTest loads only JPA entities, repositories, and EntityManager, wrapping each test in a transaction that rolls back automatically.',
      ['Ideal for testing custom @Query, derived methods, and entity mappings.', 'Uses an embedded DB by default or real DB with @AutoConfigureTestDatabase(replace = NONE).', 'Inject TestEntityManager to seed test rows cleanly.'],
      `@DataJpaTest
class ProductRepositoryTest {
    @Autowired ProductRepository repo;

    @Test
    void findsBySku() {
        repo.save(new Product("SKU-1", "Tea"));
        assertTrue(repo.findBySku("SKU-1").isPresent());
    }
}`,
      `Runs against test DB and rolls back cleanly after test finishes`,
      ['@DataJpaTest', 'Repository Testing'],
    ],
    [
      '@MockBean',
      '@MockBean (Legacy) & Current Alternatives',
      '@MockBean was Spring Boot’s annotation to replace a bean in the ApplicationContext with a Mockito mock; starting in Spring Boot 3.4+, it is deprecated in favor of @MockitoBean.',
      ['Still seen widely in existing Spring Boot 2.x and 3.0–3.3 codebases.', 'Replaces real Spring beans inside @WebMvcTest or @SpringBootTest.', 'Migrate to @MockitoBean (from org.springframework.test.context.bean.override.mockito) in Spring Boot 3.4+.'],
      `// Legacy (Spring Boot <= 3.3):
// @MockBean
// private PaymentGateway paymentGateway;

// Current (Spring Boot 3.4+):
@MockitoBean
private PaymentGateway paymentGateway;`,
      `Understand @MockBean in legacy code and use @MockitoBean in modern Boot`,
      ['@MockBean', 'Migration'],
    ],
    [
      '@MockitoBean',
      '@MockitoBean (Spring Boot 3.4+)',
      '@MockitoBean is the modern Spring Framework 6.2 / Spring Boot 3.4+ annotation that registers a Mockito mock override in the Spring TestContext.',
      ['Replaces deprecated @MockBean with cleaner Spring-native bean override support.', 'Works in @WebMvcTest, @SpringBootTest, and custom test configs.', 'Pair with @MockitoSpyBean when you want to spy on a real bean instead of full mocking.'],
      `@WebMvcTest(InvoiceController.class)
class InvoiceControllerTest {
    @Autowired MockMvc mockMvc;
    @MockitoBean InvoiceService invoiceService;
}`,
      `Injects Mockito mock of InvoiceService into InvoiceController`,
      ['@MockitoBean', 'Spring Boot 3.4+'],
    ],
    [
      '@Mock',
      '@Mock Annotation (Mockito)',
      '@Mock creates a pure Mockito mock object in plain JUnit 5 unit tests without starting any Spring ApplicationContext.',
      ['Requires @ExtendWith(MockitoExtension.class) on the test class.', 'Use @Mock for unit tests; use @MockitoBean when you need the mock inside a Spring context.', 'Unstubbed methods return default values (null, 0, empty list).'],
      `@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    @Mock OrderRepository orderRepo;
    @InjectMocks OrderService orderService;
}`,
      `Creates isolated mock OrderRepository for fast unit tests`,
      ['@Mock', 'MockitoExtension'],
    ],
    [
      '@InjectMocks',
      '@InjectMocks Annotation (Mockito)',
      '@InjectMocks instantiates the class under test and automatically injects @Mock or @Spy fields into its constructor or fields.',
      ['Constructor injection is preferred — Mockito resolves constructor arguments by type.', 'No Spring DI container is involved.', 'Combine with @Mock for clean, zero-boilerplate unit test setup.'],
      `@ExtendWith(MockitoExtension.class)
class UserServiceTest {
    @Mock UserRepository userRepo;
    @Mock PasswordEncoder encoder;
    @InjectMocks UserService userService; // Receives both mocks via constructor
}`,
      `UserService instantiated with mocked UserRepository and PasswordEncoder`,
      ['@InjectMocks', 'Unit Testing'],
    ],
    [
      '@Autowired in Tests',
      '@Autowired in Spring Tests',
      'In @SpringBootTest, @WebMvcTest, or @DataJpaTest classes, @Autowired injects real Spring-managed beans (MockMvc, repositories, TestRestTemplate) into test fields.',
      ['Tests support field injection via @Autowired (or constructor injection with JUnit 5 ParameterResolver).', 'Only works when a Spring TestContext annotation is present on the test class.', 'Never mix @InjectMocks with @Autowired on the same bean.'],
      `@SpringBootTest
class VendorServiceIT {
    @Autowired
    private VendorService vendorService;
}`,
      `Injects real VendorService wired with live Spring beans`,
      ['@Autowired', 'TestContext'],
    ],
    [
      'MockMvc',
      'MockMvc for Controller Testing',
      'MockMvc simulates HTTP requests (GET, POST, headers, JSON body, cookies) directly through Spring MVC’s DispatcherServlet without starting an HTTP server.',
      ['Fast execution with full validation, Jackson serialization, and @RestControllerAdvice.', 'Fluent assertions with .andExpect(status().isOk()) and .andExpect(jsonPath("$.name").value("Tea")).', 'Supports Spring Security mock users via .with(user("admin").roles("ADMIN")).'],
      `mockMvc.perform(get("/api/products/1").accept(MediaType.APPLICATION_JSON))
    .andExpect(status().isOk())
    .andExpect(jsonPath("$.id").value(1));`,
      `Status = 200, $.id = 1 verified without binding TCP port`,
      ['MockMvc', 'jsonPath'],
    ],
    [
      'Testing REST APIs',
      'Testing REST APIs End-to-End',
      'REST API testing verifies status codes, response JSON structure, validation error messages, and authentication/authorization headers.',
      ['Test both happy paths (200/201) and failure paths (400/401/403/404).', 'Use @WebMvcTest + MockMvc for fast controller tests, or TestRestTemplate/WebTestClient with @SpringBootTest for full-stack.', 'Verify Content-Type and error payload structure.'],
      `mockMvc.perform(post("/api/auth/login")
        .contentType(MediaType.APPLICATION_JSON)
        .content("{\\"email\\":\\"a@b.com\\",\\"password\\":\\"pass\\"}"))
    .andExpect(status().isOk())
    .andExpect(jsonPath("$.accessToken").isNotEmpty());`,
      `Verifies login endpoint returns 200 OK with non-empty accessToken`,
      ['REST Testing', 'MockMvc'],
    ],
    [
      'Testing Service Layer',
      'Testing the Service Layer',
      'Service layer tests focus on business rules, calculations, branching, and exception throwing using JUnit 5 and Mockito.',
      ['Keep service unit tests completely free of Spring context startup.', 'Test edge cases: null inputs, insufficient balance, duplicate records.', 'Verify repository save/delete calls with ArgumentCaptor when needed.'],
      `@Test
void throwsWhenBalanceInsufficient() {
    when(accountRepo.findById(1L)).thenReturn(Optional.of(new Account(1L, new BigDecimal("50"))));
    assertThrows(InsufficientFundsException.class,
        () -> accountService.withdraw(1L, new BigDecimal("100")));
}`,
      `Asserts InsufficientFundsException is thrown when balance < withdrawal`,
      ['Service Testing', 'Mockito'],
    ],
    [
      'Testing Repository Layer',
      'Testing the Repository Layer',
      'Repository tests validate custom @Query JPQL/SQL, derived query methods, pagination, and database constraints using @DataJpaTest.',
      ['No need to test built-in CrudRepository methods like save() or findById().', 'Test complex WHERE clauses, JOIN FETCH, and unique constraint violations.', 'Use Testcontainers MySQL/PostgreSQL for native SQL queries that H2 cannot parse.'],
      `@DataJpaTest
class OrderRepoTest {
    @Autowired OrderRepository orderRepo;

    @Test
    void countsPendingOrders() {
        orderRepo.save(new Order(OrderStatus.PENDING));
        assertEquals(1, orderRepo.countByStatus(OrderStatus.PENDING));
    }
}`,
      `Executes real JPQL countByStatus against test database`,
      ['@DataJpaTest', 'Repository'],
    ],
    [
      'Exception Testing',
      'Exception Testing in JUnit 5 & MockMvc',
      'Exception testing verifies both that services throw the right domain exception and that GlobalExceptionHandler maps it to the expected HTTP status and JSON error.',
      ['In unit tests: ResourceNotFoundException ex = assertThrows(ResourceNotFoundException.class, () -> ...).', 'Assert on ex.getMessage() or error codes.', 'In MockMvc tests: assert status().isNotFound() and jsonPath("$.message").'],
      `ResourceNotFoundException ex = assertThrows(
    ResourceNotFoundException.class,
    () -> productService.getById(999L)
);
assertTrue(ex.getMessage().contains("999"));`,
      `Passed: exception thrown with expected ID in message`,
      ['assertThrows', 'Exception Testing'],
    ],
    [
      'Test Profiles',
      'Test Profiles (@ActiveProfiles("test"))',
      'Test profiles load src/test/resources/application-test.yml so tests use isolated test databases, dummy keys, and disabled schedulers without touching dev/prod settings.',
      ['Annotate test classes with @ActiveProfiles("test").', 'Disable @EnableScheduling or external email/SMS beans in test profile.', 'Keep test properties deterministic and self-contained.'],
      `# src/test/resources/application-test.yml
spring:
  datasource:
    url: jdbc:h2:mem:testdb;MODE=MySQL
app:
  scheduling:
    enabled: false`,
      `Tests run cleanly against in-memory testdb with scheduling disabled`,
      ['@ActiveProfiles', 'application-test.yml'],
    ],
    [
      'Test Configuration',
      '@TestConfiguration',
      '@TestConfiguration defines additional or overriding beans specifically for tests without being picked up by normal component scanning.',
      ['Place inside a test class as a static nested class or in a dedicated test helper class.', 'Import explicitly with @Import(MyTestConfig.class) when needed.', 'Ideal for Testcontainers @ServiceConnection DataSource beans or fixed Clock beans.'],
      `@TestConfiguration
public class FixedClockTestConfig {
    @Bean
    public Clock clock() {
        return Clock.fixed(Instant.parse("2026-12-17T10:00:00Z"), ZoneOffset.UTC);
    }
}`,
      `Makes time-dependent tests 100% deterministic`,
      ['@TestConfiguration', 'Deterministic Tests'],
    ],
    [
      'Code Coverage',
      'Code Coverage with JaCoCo',
      'Code coverage measures which lines and branches of your Java code are executed by automated tests, commonly enforced via the JaCoCo Maven/Gradle plugin.',
      ['Run mvn test jacoco:report to generate HTML coverage reports in target/site/jacoco.', 'Focus on meaningful branch coverage in business services rather than chasing 100% on getters/setters.', 'Can fail builds automatically if coverage drops below threshold (e.g., 80%).'],
      `<plugin>
    <groupId>org.jacoco</groupId>
    <artifactId>jacoco-maven-plugin</artifactId>
    <version>0.8.12</version>
</plugin>`,
      `Generated target/site/jacoco/index.html — Line coverage: 84%, Branch: 78%`,
      ['JaCoCo', 'Coverage'],
    ],
  ]),
  ...buildSbPhase(13, 'Phase 13: Microservices & Production Concepts', 'Production', [
    [
      'What are Microservices?',
      'What are Microservices?',
      'Microservices is an architectural style that structures an application as a collection of small, independently deployable services modeled around distinct business capabilities.',
      ['Each service owns its own codebase, deployment pipeline, and database (database-per-service).', 'Services communicate over lightweight protocols (REST/HTTP, gRPC, Kafka/RabbitMQ).', 'Enables independent scaling and team autonomy.'],
      `// Example microservice split:
// auth-service     (port 8081) -> auth_db
// order-service    (port 8082) -> orders_db
// payment-service  (port 8083) -> payments_db`,
      `Each domain service scales and deploys independently`,
      ['Microservices', 'Architecture'],
    ],
    [
      'Monolithic vs Microservices',
      'Monolithic vs Microservices Architecture',
      'A monolith packages all modules into a single deployable unit, whereas microservices split domains into separate network-connected services.',
      ['Start with a well-structured Modular Monolith for small/medium teams; split into microservices only when scaling or team boundaries demand it.', 'Monoliths have zero network latency and simple ACID transactions.', 'Microservices trade operational complexity (tracing, eventual consistency) for independent scaling and fault isolation.'],
      `// Monolith: single JAR, in-process method calls, single DB
// Microservices: multiple JARs/containers, HTTP/Kafka calls, distributed data`,
      `Choose based on team size, scale needs, and operational maturity`,
      ['Monolith', 'Microservices', 'Trade-offs'],
    ],
    [
      'Microservices Architecture',
      'Spring Cloud Microservices Architecture',
      'A production Spring Boot microservices ecosystem combines an API Gateway, Service Discovery, Config Server, Resilience4j, distributed tracing, and observability.',
      ['Edge requests enter through API Gateway (routing, rate limiting, JWT auth).', 'Internal services discover peers via Service Registry or Kubernetes DNS.', 'Async events via Kafka/RabbitMQ decouple cross-service workflows.'],
      `// Typical flow:
// Client -> API Gateway -> Order Service -> (OpenFeign + CircuitBreaker) -> Inventory Service
//                                        -> (Kafka Event) -> Notification Service`,
      `Decoupled, resilient service topology`,
      ['Spring Cloud', 'Architecture'],
    ],
    [
      'Service-to-Service Communication',
      'Service-to-Service Communication',
      'Microservices communicate synchronously over HTTP/gRPC (RestClient, WebClient, OpenFeign) or asynchronously via message brokers (Kafka, RabbitMQ).',
      ['Prefer async messaging for side effects and cross-domain state sync to avoid tight coupling.', 'Always configure timeouts, retries, and circuit breakers on synchronous HTTP calls.', 'Propagate correlation/trace IDs and auth headers across hops.'],
      `// Spring Boot 3.2+ fluent RestClient:
InventoryDto stock = restClient.get()
    .uri("http://inventory-service/api/stock/{sku}", sku)
    .retrieve()
    .body(InventoryDto.class);`,
      `Fetches stock synchronously with configured connect/read timeouts`,
      ['RestClient', 'IPC', 'Kafka'],
    ],
    [
      'RestTemplate',
      'RestTemplate (Legacy Synchronous Client)',
      'RestTemplate is Spring’s classic synchronous HTTP client; it is in maintenance mode, with Spring recommending RestClient (sync) or WebClient (reactive/async) for new projects.',
      ['Still found in many existing Spring Boot 2/3 codebases.', 'Always configure connect and read timeouts via RestTemplateBuilder.', 'New Spring Boot 3.2+ apps should prefer RestClient or OpenFeign.'],
      `@Bean
public RestTemplate restTemplate(RestTemplateBuilder builder) {
    return builder
        .connectTimeout(Duration.ofSeconds(3))
        .readTimeout(Duration.ofSeconds(5))
        .build();
}`,
      `RestTemplate configured with 3s connect and 5s read timeouts`,
      ['RestTemplate', 'HTTP Client'],
    ],
    [
      'WebClient',
      'WebClient (Reactive Non-Blocking Client)',
      'WebClient (from spring-boot-starter-webflux) is a modern non-blocking HTTP client supporting both reactive streams (Mono/Flux) and synchronous .block() calls.',
      ['Does not block a servlet thread while waiting for downstream I/O.', 'Supports fluent headers, status error handling (onStatus), and streaming.', 'Preferred when calling multiple services concurrently with Mono.zip().'],
      `UserDto user = webClient.get()
    .uri("http://user-service/api/users/{id}", id)
    .retrieve()
    .bodyToMono(UserDto.class)
    .block(Duration.ofSeconds(3));`,
      `Retrieves UserDto via WebClient with 3-second timeout`,
      ['WebClient', 'WebFlux'],
    ],
    [
      'OpenFeign',
      'Spring Cloud OpenFeign',
      'OpenFeign is a declarative HTTP client where you define a Java interface with Spring MVC annotations and Feign generates the HTTP implementation at runtime.',
      ['Eliminates URL-building and boilerplate HTTP client code.', 'Integrates automatically with Service Discovery (Eureka/K8s) and Resilience4j circuit breakers.', 'Enable via @EnableFeignClients on the application class.'],
      `@FeignClient(name = "inventory-service", url = "\${clients.inventory.url}")
public interface InventoryClient {
    @GetMapping("/api/stock/{sku}")
    StockDto getStock(@PathVariable String sku);
}`,
      `Calling inventoryClient.getStock("SKU-1") sends HTTP GET automatically`,
      ['OpenFeign', 'Declarative Client'],
    ],
    [
      'Service Discovery Concepts',
      'Service Discovery (Eureka / Kubernetes)',
      'Service Discovery maintains a live registry of service names to healthy host:port instances so callers never hardcode IP addresses.',
      ['Classic Spring Cloud uses Netflix Eureka Server + Eureka Client.', 'In Kubernetes environments, built-in K8s Service DNS + CoreDNS handles discovery natively.', 'Includes periodic health heartbeats to deregister crashed instances.'],
      `# Eureka client registration example
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/`,
      `order-service registers dynamically and resolves http://inventory-service`,
      ['Service Discovery', 'Eureka', 'Kubernetes'],
    ],
    [
      'API Gateway Concepts',
      'API Gateway (Spring Cloud Gateway)',
      'An API Gateway acts as the single entry point for all external clients, handling routing, JWT authentication, rate limiting, and CORS in one place.',
      ['Hides internal microservice topology and ports from browsers/mobile apps.', 'Spring Cloud Gateway runs on non-blocking Netty/WebFlux.', 'Supports route predicates, path rewriting, and response caching filters.'],
      `spring:
  cloud:
    gateway:
      routes:
        - id: order-route
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**`,
      `Routes external /api/orders/** traffic to load-balanced order-service`,
      ['API Gateway', 'Spring Cloud Gateway'],
    ],
    [
      'Centralized Configuration',
      'Centralized Configuration (Spring Cloud Config)',
      'Centralized configuration stores environment configs for all microservices in one Git-backed Config Server (or K8s ConfigMaps/Vault) instead of duplicating YAML across repos.',
      ['Supports per-service and per-profile configs (order-service-prod.yml).', 'Supports dynamic refresh without restarting via /actuator/refresh + @RefreshScope.', 'Sensitive secrets can be encrypted or delegated to HashiCorp Vault.'],
      `spring:
  config:
    import: "optional:configserver:http://config-server:8888"`,
      `Service pulls centralized configuration from Config Server on startup`,
      ['Config Server', 'Spring Cloud'],
    ],
    [
      'Circuit Breaker',
      'Circuit Breaker Pattern',
      'A Circuit Breaker stops calling a failing or slow downstream service once failure thresholds trip, returning a fallback immediately to prevent cascading failures.',
      ['Three states: CLOSED (normal), OPEN (fail fast), HALF_OPEN (probe recovery).', 'Protects thread pools from hanging on unresponsive dependencies.', 'Provides graceful degradation via fallback methods.'],
      `// CLOSED -> failures > 50% -> OPEN (calls fail fast with fallback)
// After waitDuration -> HALF_OPEN (test calls) -> CLOSED if healthy`,
      `Prevents one slow service from taking down the entire platform`,
      ['Circuit Breaker', 'Fault Tolerance'],
    ],
    [
      'Resilience4j',
      'Resilience4j in Spring Boot',
      'Resilience4j is the lightweight fault-tolerance library integrated into Spring Boot / Spring Cloud for CircuitBreaker, Retry, RateLimiter, and Bulkhead.',
      ['Replaces legacy Netflix Hystrix.', 'Configured cleanly via annotations (@CircuitBreaker, @Retry) and application.yml.', 'Exposes state and failure metrics directly to Actuator/Prometheus.'],
      `@CircuitBreaker(name = "inventoryCb", fallbackMethod = "fallbackStock")
public StockDto checkStock(String sku) {
    return inventoryClient.getStock(sku);
}

public StockDto fallbackStock(String sku, Throwable ex) {
    return new StockDto(sku, 0, true); // Graceful fallback
}`,
      `Calls fallbackStock() when inventory-service circuit is OPEN`,
      ['Resilience4j', '@CircuitBreaker'],
    ],
    [
      'Retry Mechanism',
      'Retry Mechanism (@Retry)',
      'A Retry mechanism automatically re-attempts transient failures (network blips, 503s, timeouts) with configurable max attempts and exponential backoff.',
      ['Only retry idempotent operations (GET, or POST with an Idempotency-Key).', 'Use exponential backoff + jitter so retries do not overload a recovering service.', 'Combine with CircuitBreaker so retries stop when the circuit opens.'],
      `@Retry(name = "paymentApi")
public PaymentStatus verifyStatus(String txId) {
    return paymentClient.getStatus(txId);
}`,
      `Retries up to 3 times with 500ms backoff on transient IOException`,
      ['@Retry', 'Backoff'],
    ],
    [
      'Rate Limiting',
      'Rate Limiting',
      'Rate limiting caps the number of requests a client or IP can make within a time window, protecting APIs from abuse, bots, and noisy neighbors.',
      ['Enforced at API Gateway (Redis RequestRateLimiter) or service level (Bucket4j / Resilience4j).', 'Returns HTTP 429 Too Many Requests when the quota is exceeded.', 'Common algorithms: Token Bucket and Sliding Window.'],
      `resilience4j:
  ratelimiter:
    instances:
      publicApi:
        limitForPeriod: 100
        limitRefreshPeriod: 1m`,
      `Allows 100 requests per minute; excess calls receive HTTP 429`,
      ['Rate Limiting', '429 Too Many Requests'],
    ],
    [
      'Distributed Logging',
      'Distributed Logging & Correlation IDs',
      'Distributed logging aggregates logs from all microservice instances into a central store (ELK, Loki, CloudWatch) tagged with traceId and spanId.',
      ['Log in structured JSON format in production for easy filtering.', 'Include traceId/spanId in MDC (Mapped Diagnostic Context) on every log line.', 'Allows viewing all logs for a single user request across 5+ services.'],
      `logging.pattern.level=%5p [\${spring.application.name:},%X{traceId:-},%X{spanId:-}]`,
      `INFO [order-service,65a1f9c2b84e1201,9d3c1a2e4f110022] Order 1042 created`,
      ['Distributed Logging', 'MDC', 'ELK'],
    ],
    [
      'Distributed Tracing',
      'Distributed Tracing (Micrometer & OpenTelemetry)',
      'Distributed tracing tracks the exact timeline and latency breakdown of a single request as it hops across API Gateway, microservices, databases, and queues.',
      ['Spring Boot 3 uses Micrometer Tracing bridging to OpenTelemetry or Zipkin/Tempo.', 'Automatically propagates W3C traceparent headers over RestClient, WebClient, and Kafka.', 'Pinpoints which downstream service or SQL query caused tail latency.'],
      `<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-tracing-bridge-otel</artifactId>
</dependency>`,
      `Exports end-to-end spans to Zipkin / Grafana Tempo / Jaeger`,
      ['OpenTelemetry', 'Micrometer Tracing'],
    ],
    [
      'Spring Boot Actuator',
      'Spring Boot Actuator',
      'spring-boot-starter-actuator adds production-ready operational endpoints (/actuator/health, /metrics, /info, /prometheus) for monitoring and managing a running app.',
      ['Never expose sensitive endpoints (/env, /heapdump, /beans) publicly without authentication.', 'Commonly expose only health, info, and prometheus in production.', 'Supports Kubernetes liveness and readiness probes out of the box.'],
      `management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus`,
      `Exposes /actuator/health, /actuator/info, /actuator/metrics, /actuator/prometheus`,
      ['Actuator', 'Observability'],
    ],
    [
      'Health Endpoints',
      'Actuator Health Endpoints & Probes',
      'The /actuator/health endpoint checks application liveness, readiness, database connectivity, disk space, and custom HealthIndicators.',
      ['Kubernetes uses /actuator/health/liveness and /actuator/health/readiness.', 'Returns HTTP 200 {"status":"UP"} when healthy, HTTP 503 when DOWN.', 'Implement HealthIndicator for custom external dependency checks.'],
      `management.endpoint.health.probes.enabled=true
management.endpoint.health.show-details=when_authorized`,
      `GET /actuator/health -> { "status": "UP" }`,
      ['Health Check', 'Kubernetes Probes'],
    ],
    [
      'Metrics',
      'Application Metrics with Micrometer',
      'Spring Boot integrates Micrometer as a vendor-neutral metrics facade, tracking JVM memory, GC, HTTP latency, HikariCP pools, and custom business counters.',
      ['Export to Prometheus (/actuator/prometheus), Datadog, CloudWatch, or InfluxDB.', 'Create custom Counter or Timer beans via MeterRegistry.', 'Visualize metrics on Grafana dashboards.'],
      `meterRegistry.counter("orders.placed", "channel", "web").increment();`,
      `orders_placed_total{channel="web"} 42.0`,
      ['Micrometer', 'Prometheus', 'Metrics'],
    ],
    [
      'Application Monitoring',
      'Production Application Monitoring',
      'Production monitoring combines the three pillars of observability—Metrics (Prometheus/Grafana), Logs (Loki/ELK), and Traces (OpenTelemetry)—with alerting.',
      ['Alert on high 5xx error rates, p99 latency spikes, DB pool saturation, and JVM OOM.', 'Track business KPIs alongside infrastructure health.', 'Use Actuator + Prometheus + Grafana as the standard open-source stack.'],
      `# Prometheus scrape target in prometheus.yml:
# metrics_path: '/actuator/prometheus'
# scrape_interval: 15s`,
      `Grafana dashboards show live RPS, p95 latency, Hikari active connections, and JVM heap`,
      ['Observability', 'Grafana', 'Alerting'],
    ],
  ]),
  ...buildSbPhase(14, 'Phase 14: Professional Spring Boot Development', 'Production', [
    [
      'Layered Architecture',
      'Layered Architecture in Spring Boot',
      'Layered architecture separates responsibilities cleanly into Presentation (Controller), Business Logic (Service), Persistence (Repository), and Domain/DTO models.',
      ['Dependencies flow downward: Controller -> Service -> Repository.', 'Controllers never inject Repositories directly; Services encapsulate transactions and business rules.', 'Simplifies unit testing, refactoring, and team collaboration.'],
      `com.app.vendor
  ├── controller   // HTTP routing & validation
  ├── service      // Business logic & @Transactional
  ├── repository   // Spring Data JPA / JDBC
  ├── entity       // Database models
  └── dto          // API request/response contracts`,
      `Clean separation between HTTP, business rules, and persistence`,
      ['Layered Architecture', 'Clean Code'],
    ],
    [
      'Controller Layer',
      'Controller Layer Best Practices',
      'The Controller layer handles HTTP concerns only: request mapping, @Valid DTO validation, extracting auth principal, delegating to a Service, and returning ResponseEntity.',
      ['Keep controllers thin — zero SQL, zero business calculations.', 'Never accept or return JPA @Entity classes directly in API endpoints.', 'Use consistent RESTful URLs and HTTP status codes.'],
      `@RestController
@RequestMapping("/api/v1/vendors")
public class VendorController {
    private final VendorService vendorService;
    public VendorController(VendorService vendorService) { this.vendorService = vendorService; }

    @PostMapping
    public ResponseEntity<VendorDto> create(@Valid @RequestBody CreateVendorReq req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(vendorService.create(req));
    }
}`,
      `Thin controller delegates immediately to VendorService`,
      ['Controller', 'REST'],
    ],
    [
      'Service Layer',
      'Service Layer Best Practices',
      'The Service layer owns business workflows, validations, @Transactional boundaries, event publishing, and coordinating multiple repositories.',
      ['Prefer constructor injection with private final fields.', 'Throw meaningful domain exceptions (NotFoundException, ConflictException).', 'Keep services focused by domain capability (OrderService, PaymentService).'],
      `@Service
@Transactional(readOnly = true)
public class VendorService {
    private final VendorRepository repo;
    public VendorService(VendorRepository repo) { this.repo = repo; }

    @Transactional
    public VendorDto create(CreateVendorReq req) {
        if (repo.existsByEmail(req.email())) throw new DuplicateEmailException(req.email());
        return VendorDto.from(repo.save(new Vendor(req.name(), req.email())));
    }
}`,
      `Enforces duplicate check inside an atomic transaction`,
      ['Service Layer', '@Transactional'],
    ],
    [
      'Repository Layer',
      'Repository Layer Best Practices',
      'The Repository layer abstracts database access using Spring Data JPA interfaces or JdbcTemplate/NamedParameterJdbcTemplate.',
      ['Keep repositories free of business logic.', 'Prefer projections or JOIN FETCH for read-heavy queries.', 'Name query methods clearly by domain intent.'],
      `public interface VendorRepository extends JpaRepository<Vendor, Long> {
    boolean existsByEmail(String email);
    Optional<Vendor> findByCodeAndActiveTrue(String code);
}`,
      `Focused data-access contract backed by Spring Data JPA`,
      ['Repository Layer', 'Data Access'],
    ],
    [
      'DTO Pattern',
      'DTO (Data Transfer Object) Pattern',
      'DTOs are immutable request/response models (often Java records) that decouple public API JSON contracts from internal database @Entity schemas.',
      ['Prevents over-posting attacks (mass assignment) and accidental exposure of passwordHash or internal columns.', 'Prevents LazyInitializationException and infinite JSON recursion on bidirectional entities.', 'Allows API versioning without breaking database tables.'],
      `public record VendorDto(Long id, String name, String email, boolean active) {}`,
      `Clean, immutable JSON payload isolated from JPA @Entity`,
      ['DTO', 'Java Record', 'Security'],
    ],
    [
      'Entity-to-DTO Mapping',
      'Entity-to-DTO Mapping',
      'Entity-to-DTO mapping converts persistence entities into API DTOs (and request DTOs into entities) inside the service or dedicated mapper layer.',
      ['Can be done manually (static factory methods), with MapStruct (compile-time, fastest), or ModelMapper.', 'Keep mapping pure and side-effect free.', 'Ensure lazy collections are not accidentally triggered during mapping.'],
      `public record VendorDto(Long id, String name, String email) {
    public static VendorDto from(Vendor v) {
        return new VendorDto(v.getId(), v.getName(), v.getEmail());
    }
}`,
      `Maps Vendor entity to VendorDto with zero reflection overhead`,
      ['Mapping', 'DTO'],
    ],
    [
      'Mapper Classes',
      'Dedicated Mapper Classes',
      'Dedicated Mapper classes (or interfaces) centralize complex Entity <-> DTO conversions so neither services nor DTOs get cluttered.',
      ['Easy to unit test independently.', 'Annotate manual mappers with @Component if they need helper services.', 'Keeps transformation rules in one discoverable place.'],
      `@Component
public class OrderMapper {
    public OrderDto toDto(Order order) {
        return new OrderDto(order.getId(), order.getOrderNumber(), order.getTotalAmount());
    }
}`,
      `Centralized mapping logic reusable across services`,
      ['Mapper', 'Clean Code'],
    ],
    [
      'ModelMapper',
      'ModelMapper Library',
      'ModelMapper automatically maps fields between objects with matching property names at runtime using reflection.',
      ['Quick to set up for simple matching DTOs.', 'Slower than MapStruct because it uses runtime reflection.', 'Requires explicit PropertyMap rules when nested field names differ; MapStruct is preferred in high-throughput apps.'],
      `ModelMapper mapper = new ModelMapper();
UserDto dto = mapper.map(userEntity, UserDto.class);`,
      `Maps matching fields dynamically at runtime`,
      ['ModelMapper', 'Reflection'],
    ],
    [
      'MapStruct',
      'MapStruct (Compile-Time Mapper)',
      'MapStruct is an annotation processor that generates type-safe, plain Java mapping code at compile time with zero reflection overhead.',
      ['Fails at compile time if a target field is unmapped or types mismatch.', 'Generates Spring beans automatically via @Mapper(componentModel = "spring").', 'Industry-preferred mapper for performance and safety in Spring Boot.'],
      `@Mapper(componentModel = "spring")
public interface VendorMapper {
    @Mapping(source = "companyName", target = "name")
    VendorDto toDto(Vendor vendor);
}`,
      `Generates VendorMapperImpl at compile time with direct getter/setter calls`,
      ['MapStruct', 'Annotation Processor'],
    ],
    [
      'Clean Code Principles',
      'Clean Code Principles in Spring Boot',
      'Clean code emphasizes readable naming, small single-responsibility methods, early returns, immutability, and avoiding magic numbers or duplicate logic.',
      ['Prefer constructor injection over field @Autowired.', 'Use Java records and Optional cleanly instead of null checks everywhere.', 'Extract shared logic into small private helpers or domain methods.'],
      `// Early return keeps nesting shallow
public BigDecimal calculateDiscount(Customer c, BigDecimal amount) {
    if (c == null || !c.isVip()) return BigDecimal.ZERO;
    return amount.multiply(new BigDecimal("0.10"));
}`,
      `Concise, self-documenting business method`,
      ['Clean Code', 'Readability'],
    ],
    [
      'SOLID Principles',
      'SOLID Principles in Spring Boot',
      'SOLID principles guide maintainable OOP design in Spring: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.',
      ['SRP: Split giant services into focused OrderService, PricingService, TaxService.', 'OCP/DIP: Depend on interfaces (PaymentGateway) and inject implementations (StripeGateway, RazorpayGateway) via Spring DI.', 'ISP: Keep repository and service interfaces focused rather than bloated.'],
      `public interface PaymentGateway {
    PaymentReceipt charge(BigDecimal amount);
}

@Service
public class CheckoutService {
    private final PaymentGateway gateway; // Depends on abstraction (DIP)
    public CheckoutService(PaymentGateway gateway) { this.gateway = gateway; }
}`,
      `Swap payment providers without modifying CheckoutService`,
      ['SOLID', 'Dependency Inversion'],
    ],
    [
      'Dependency Management',
      'Maven/Gradle Dependency Management',
      'Spring Boot’s spring-boot-starter-parent BOM (Bill of Materials) curates tested, compatible versions of Spring, Hibernate, Jackson, Tomcat, and Micrometer.',
      ['Omit <version> tags for libraries managed by the Spring Boot BOM.', 'Run mvn dependency:tree to diagnose version conflicts or duplicate jars.', 'Keep third-party dependencies minimal and patched for CVEs.'],
      `<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.4.0</version>
</parent>`,
      `All starter dependencies resolve compatible versions automatically`,
      ['Maven BOM', 'Dependencies'],
    ],
    [
      'API Versioning',
      'REST API Versioning Strategies',
      'API versioning lets you evolve endpoints and payloads without breaking existing mobile apps or third-party integrations.',
      ['URI path versioning (/api/v1/orders, /api/v2/orders) is the simplest and most visible.', 'Header versioning (X-API-Version: 2) or Media Type versioning keep URLs clean.', 'Maintain backward compatibility for additive fields before introducing a new version.'],
      `@RestController
@RequestMapping("/api/v1/orders")
public class OrderV1Controller { /* ... */ }`,
      `Explicit /api/v1/orders endpoint prefix`,
      ['API Versioning', 'REST'],
    ],
    [
      'Swagger / OpenAPI',
      'Swagger / OpenAPI Documentation (springdoc)',
      'springdoc-openapi automatically inspects your Spring Boot controllers, DTOs, and validation annotations to generate an interactive OpenAPI 3 specification and Swagger UI.',
      ['Add org.springdoc:springdoc-openapi-starter-webmvc-ui to pom.xml.', 'Access interactive docs at /swagger-ui.html and JSON spec at /v3/api-docs.', 'Use @Operation and @Tag annotations to enrich endpoint descriptions; disable in prod if public.'],
      `@Operation(summary = "Create a new vendor invoice")
@PostMapping("/invoices")
public InvoiceDto create(@Valid @RequestBody CreateInvoiceReq req) {
    return invoiceService.create(req);
}`,
      `Live interactive API docs served at http://localhost:8080/swagger-ui.html`,
      ['OpenAPI', 'Swagger', 'springdoc'],
    ],
    [
      'Logging with SLF4J',
      'Logging with SLF4J',
      'SLF4J (Simple Logging Facade for Java) is the standard logging API in Spring Boot, letting you log with parameterized placeholders without string concatenation overhead.',
      ['Always use {} placeholders: log.info("Order {} placed by {}", orderId, userId).', 'Use appropriate levels: ERROR (needs action), WARN (recoverable), INFO (lifecycle), DEBUG (dev).', 'Never log passwords, JWT tokens, or credit card numbers.'],
      `private static final Logger log = LoggerFactory.getLogger(OrderService.class);

public void cancel(Long orderId) {
    log.info("Cancelling order id={}", orderId);
}`,
      `INFO  com.app.OrderService : Cancelling order id=1042`,
      ['SLF4J', 'Logging'],
    ],
    [
      'Logback',
      'Logback Configuration (logback-spring.xml)',
      'Logback is Spring Boot’s default SLF4J logging implementation, supporting rolling file appenders, JSON formatting, and profile-based rules in logback-spring.xml.',
      ['Use logback-spring.xml (not logback.xml) so <springProfile> tags work.', 'Configure SizeAndTimeBasedRollingPolicy to prevent logs from filling server disks.', 'Use LogstashEncoder for structured JSON logs in Kubernetes/cloud environments.'],
      `<configuration>
  <springProfile name="prod">
    <root level="INFO">
      <appender-ref ref="ROLLING_FILE"/>
    </root>
  </springProfile>
</configuration>`,
      `Writes compressed daily/size-rolled logs in prod profile`,
      ['Logback', 'logback-spring.xml'],
    ],
    [
      'Lombok',
      'Project Lombok in Spring Boot',
      'Lombok reduces Java boilerplate (getters, setters, constructors, builders, loggers) via compile-time annotations like @Data, @Builder, @Slf4j, and @RequiredArgsConstructor.',
      ['@RequiredArgsConstructor generates a constructor for all private final fields — great for DI.', 'Avoid @Data on JPA @Entity classes (equals/hashCode on mutable fields and toString() on lazy associations cause bugs); use @Getter/@Setter instead.', 'Java 17+ records replace many Lombok @Value DTO use cases natively.'],
      `@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {
    private final PaymentRepository repo;

    public void process(Long id) {
        log.info("Processing payment {}", id);
    }
}`,
      `Generates constructor for repo and SLF4J log field at compile time`,
      ['Lombok', '@RequiredArgsConstructor', '@Slf4j'],
    ],
    [
      'Custom Annotations',
      'Custom Annotations & Meta-Annotations',
      'Custom annotations let you compose multiple Spring annotations (like @RestController + @RequestMapping) or attach AOP cross-cutting behavior (auditing, timing, rate limits).',
      ['Meta-annotations bundle repeated Spring annotations cleanly.', 'AOP @Around("@annotation(TrackExecution)") intercepts any method marked with your custom annotation.', 'Keeps cross-cutting concerns out of business methods.'],
      `@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface LogExecutionTime {}

@Aspect @Component
public class TimingAspect {
    @Around("@annotation(LogExecutionTime)")
    public Object time(ProceedingJoinPoint pjp) throws Throwable {
        long start = System.currentTimeMillis();
        try { return pjp.proceed(); }
        finally { System.out.println(pjp.getSignature() + " took " + (System.currentTimeMillis() - start) + "ms"); }
    }
}`,
      `OrderService.create() took 18ms`,
      ['Custom Annotations', 'Spring AOP'],
    ],
    [
      'Reusable Service Classes',
      'Designing Reusable Service Classes',
      'Reusable services encapsulate cross-domain capabilities (StorageService, EmailService, AuditService, PdfGenerator) behind clean interfaces injected wherever needed.',
      ['Depend on interfaces so implementations (LocalStorage vs S3Storage) can be swapped via @Profile or @ConditionalOnProperty.', 'Keep methods stateless and thread-safe (Spring services are singletons).', 'Avoid circular dependencies between services.'],
      `public interface StorageService {
    String upload(String folder, MultipartFile file);
    Resource load(String key);
}`,
      `Shared StorageService interface injected into InvoiceService and ProfileService`,
      ['Reusable Services', 'Interfaces'],
    ],
    [
      'Reusable API Response Classes',
      'Reusable API Response Wrapper',
      'A generic ApiResponse<T> wrapper standardizes success and metadata payloads across every REST endpoint in your application.',
      ['Includes consistent fields like success, message, data, and timestamp.', 'Use Java generics (ApiResponse<T>) or Java records for type safety.', 'Pairs cleanly with GlobalExceptionHandler error responses.'],
      `public record ApiResponse<T>(boolean success, String message, T data, Instant timestamp) {
    public static <T> ApiResponse<T> ok(T data) {
        return new ApiResponse<>(true, "OK", data, Instant.now());
    }
}`,
      `{ "success": true, "message": "OK", "data": { ... }, "timestamp": "..." }`,
      ['ApiResponse', 'Generics'],
    ],
    [
      'Database Migration Concepts',
      'Database Migration Concepts',
      'Database migrations version-control SQL schema changes (CREATE TABLE, ALTER TABLE, indexes) as incremental scripts rather than relying on Hibernate ddl-auto=update.',
      ['Never use spring.jpa.hibernate.ddl-auto=update in production (it cannot safely rename/drop columns or handle data migrations).', 'Set spring.jpa.hibernate.ddl-auto=validate in production alongside Flyway or Liquibase.', 'Every schema change gets an immutable, reviewed migration script in Git.'],
      `spring.jpa.hibernate.ddl-auto=validate`,
      `Hibernate verifies JPA entities match the migrated DB schema on startup`,
      ['Migrations', 'ddl-auto=validate'],
    ],
    [
      'Flyway',
      'Flyway Database Migrations',
      'Flyway executes versioned SQL migration files (V1__init.sql, V2__add_vendor_status.sql) in order on startup and tracks applied checksums in flyway_schema_history.',
      ['Simple SQL-first workflow in src/main/resources/db/migration.', 'Never edit an already-applied migration file; create a new V3__... script instead.', 'Auto-runs at Spring Boot startup when flyway-core is on the classpath.'],
      `-- src/main/resources/db/migration/V1__create_vendors.sql
CREATE TABLE vendors (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE
);`,
      `Flyway: Successfully applied 1 migration to schema (execution time 00:00.042s)`,
      ['Flyway', 'SQL Migrations'],
    ],
    [
      'Liquibase',
      'Liquibase Database Migrations',
      'Liquibase manages schema evolution using database-agnostic changesets in YAML, XML, JSON, or SQL tracked in DATABASECHANGELOG.',
      ['Supports rollback definitions, preconditions, and cross-database portability.', 'Master changelog (db/changelog/db.changelog-master.yaml) includes ordered changeset files.', 'Auto-executes at startup when org.liquibase:liquibase-core is present.'],
      `databaseChangeLog:
  - changeSet:
      id: 1
      author: shubham
      changes:
        - createTable:
            tableName: vendors
            columns:
              - column: { name: id, type: BIGINT, autoIncrement: true, constraints: { primaryKey: true } }
              - column: { name: name, type: VARCHAR(150) }`,
      `Liquibase: ChangeSet 1::shubham ran successfully`,
      ['Liquibase', 'Changeset'],
    ],
    [
      'Production Configuration',
      'Production Configuration Checklist',
      'Production configuration hardens Spring Boot with externalized secrets, tuned HikariCP pools, graceful shutdown, non-verbose logging, and validate-only JPA.',
      ['Enable server.shutdown=graceful so in-flight HTTP requests finish before container stop.', 'Disable H2 console, stack traces in error responses (server.error.include-stacktrace=never), and show-sql.', 'Set JVM memory flags (e.g., -XX:MaxRAMPercentage=75.0) inside containers.'],
      `server:
  shutdown: graceful
spring:
  lifecycle:
    timeout-per-shutdown-phase: 30s
  jpa:
    open-in-view: false
    hibernate:
      ddl-auto: validate`,
      `App handles SIGTERM gracefully and validates schema on boot`,
      ['Production', 'Graceful Shutdown'],
    ],
    [
      'Deployment Preparation',
      'Deployment Preparation (Fat JAR & Docker)',
      'Spring Boot packages your app and embedded server into a self-contained executable JAR (mvn clean package), ready to run directly or inside a layered multi-stage Docker image.',
      ['Use multi-stage Dockerfile with a slim JRE base image (eclipse-temurin:21-jre-alpine).', 'Run container as a non-root user and expose healthcheck via /actuator/health.', 'Spring Boot also supports Buildpacks (mvn spring-boot:build-image) without writing a Dockerfile.'],
      `FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY target/app.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]`,
      `docker build -t vendor-api:1.0 . -> Lightweight production container ready`,
      ['Docker', 'Fat JAR', 'Deployment'],
    ],
  ]),
]
