import { buildSbPhase } from './shared'
import type { TechTopic } from '../technologies'

export const SB_P6_TO_P10: TechTopic[] = [
  ...buildSbPhase(6, 'Phase 6: Spring Data JPA & Hibernate', 'Intermediate', [
    [
      'What is ORM?',
      'What is ORM (Object-Relational Mapping)?',
      'ORM is a programming technique that maps Java objects (classes and fields) to relational database tables (rows and columns), eliminating manual SQL boilerplate for CRUD.',
      ['Bridges object-oriented Java models and relational SQL tables.', 'Automatically handles SQL generation, type conversion, and relationship traversal.', 'Reduces impedance mismatch between inheritance/graphs and flat tables.'],
      `// Java object maps directly to SQL row
@Entity
public class Product {
    @Id
    private Long id;
    private String name;
    private double price;
}`,
      `-- Equivalent SQL table managed by ORM
CREATE TABLE product (
  id BIGINT PRIMARY KEY,
  name VARCHAR(255),
  price DOUBLE
);`,
      ['ORM', 'JPA', 'Hibernate'],
    ],
    [
      'What is JPA?',
      'What is JPA (Jakarta Persistence API)?',
      'JPA is the standard Java/Jakarta specification (interfaces and annotations in jakarta.persistence) that defines how ORM frameworks persist and query entities.',
      ['JPA is a specification, not an implementation itself.', 'Provides standard annotations like @Entity, @Id, @Table, and EntityManager API.', 'Allows switching ORM providers (Hibernate, EclipseLink) with minimal code change.'],
      `import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

public class OrderDao {
    @PersistenceContext
    private EntityManager em;

    public Order find(Long id) {
        return em.find(Order.class, id);
    }
}`,
      `Order#101 loaded via standard JPA EntityManager`,
      ['Jakarta Persistence', 'EntityManager'],
    ],
    [
      'What is Hibernate?',
      'What is Hibernate?',
      'Hibernate is the most widely used JPA implementation in Java and the default ORM engine included in spring-boot-starter-data-jpa.',
      ['Implements the JPA specification and adds features like L2 cache and Hibernate Envers.', 'Generates dialect-specific SQL (MySQL, PostgreSQL, SQL Server) automatically.', 'Manages dirty checking, lazy loading proxies, and session caching.'],
      `spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true`,
      `Hibernate: select p1_0.id, p1_0.name from product p1_0 where p1_0.id=?`,
      ['Hibernate', 'Dialect', 'ORM'],
    ],
    [
      'JPA vs Hibernate',
      'JPA vs Hibernate',
      'JPA is the standard API specification (rules and interfaces), whereas Hibernate is a concrete ORM library that implements JPA and provides extra capabilities.',
      ['Prefer jakarta.persistence.* imports over org.hibernate.* to avoid vendor lock-in.', 'Use Hibernate-specific features only when JPA does not cover the need.', 'Spring Data JPA sits on top of JPA, which delegates to Hibernate by default.'],
      `// Standard JPA (portable)
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;

// Hibernate-specific extension (only when needed)
import org.hibernate.annotations.CreationTimestamp;`,
      `Portable JPA annotations + optional Hibernate @CreationTimestamp`,
      ['JPA', 'Hibernate', 'Best Practices'],
    ],
    [
      'Spring Data JPA',
      'Spring Data JPA',
      'Spring Data JPA is a Spring module that eliminates DAO boilerplate by generating repository implementations automatically from Java interfaces.',
      ['Provides JpaRepository, derived query methods, pagination, and auditing.', 'Automatically proxies repository interfaces at startup.', 'Integrates seamlessly with Spring @Transactional management.'],
      `public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}`,
      `No implementation class needed — Spring generates proxy at startup`,
      ['Spring Data JPA', 'Repository'],
    ],
    [
      'Entity Class',
      'Entity Class in JPA',
      'An Entity class is a lightweight POJO mapped to a database table, where each instance represents a row and each field represents a column.',
      ['Must be annotated with @Entity and have a primary key (@Id).', 'Requires a public or protected no-arg constructor for proxy creation.', 'Should not be final so Hibernate can generate lazy-loading proxies.'],
      `@Entity
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    protected Customer() {} // Required by JPA
    public Customer(String name) { this.name = name; }
}`,
      `Customer entity mapped to table "customer"`,
      ['Entity', 'POJO', 'JPA'],
    ],
    [
      '@Entity',
      '@Entity Annotation',
      '@Entity marks a Java class as a persistent JPA entity managed by the EntityManager and mapped to a relational table.',
      ['By default, table name matches the class name (or snake_case via Spring naming strategy).', 'Optional name attribute sets the JPQL entity name: @Entity(name = "Users").', 'Every @Entity class must declare an @Id field.'],
      `@Entity(name = "VendorAccount")
public class Vendor {
    @Id
    private Long id;
    private String companyName;
}`,
      `JPQL queries can reference VendorAccount`,
      ['@Entity', 'JPA'],
    ],
    [
      '@Table',
      '@Table Annotation',
      '@Table specifies the exact database table name, schema, catalog, and unique constraints for an entity when they differ from defaults.',
      ['Commonly used to map to existing tables like K_Purchase_Vouchers or plural names.', 'Supports @UniqueConstraint and @Index definitions.', 'Separate from @Entity(name=...) which only affects JPQL naming.'],
      `@Entity
@Table(name = "app_users", indexes = {
    @Index(name = "idx_user_email", columnList = "email", unique = true)
})
public class User {
    @Id private Long id;
    private String email;
}`,
      `Maps User entity to table "app_users" with unique index on email`,
      ['@Table', '@Index', 'Schema Mapping'],
    ],
    [
      '@Id',
      '@Id Annotation',
      '@Id designates the primary key property of a JPA entity, uniquely identifying each row in the database table.',
      ['Every entity must have either a simple @Id or a composite key (@EmbeddedId / @IdClass).', 'Usually paired with @GeneratedValue for auto-generated keys.', 'Wrapper types like Long or UUID are preferred over primitives so unsaved entities can be null.'],
      `@Entity
public class Invoice {
    @Id
    private Long invoiceId;
    private String invoiceNumber;
}`,
      `invoiceId acts as the primary key in the invoice table`,
      ['@Id', 'Primary Key'],
    ],
    [
      '@GeneratedValue',
      '@GeneratedValue Annotation',
      '@GeneratedValue configures how the primary key is automatically generated upon persist using IDENTITY, SEQUENCE, TABLE, or UUID strategies.',
      ['IDENTITY relies on DB auto-increment (MySQL/SQL Server); disables JDBC insert batching.', 'SEQUENCE uses a DB sequence (PostgreSQL/Oracle) and supports efficient batch inserts.', 'UUID (JPA 3.1) generates RFC-4122 UUIDs in Java or DB.'],
      `@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;

// For PostgreSQL sequence:
// @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "ord_seq")`,
      `DB assigns auto-increment ID (e.g. 1, 2, 3) on save()`,
      ['@GeneratedValue', 'GenerationType'],
    ],
    [
      '@Column',
      '@Column Annotation',
      '@Column customizes the mapping of an entity field to its database column, including name, nullability, length, uniqueness, and precision.',
      ['nullable = false enforces NOT NULL at DDL generation.', 'length = 100 controls VARCHAR size; precision/scale configure DECIMAL.', 'updatable = false prevents the column from appearing in UPDATE SQL.'],
      `@Column(name = "unit_price", nullable = false, precision = 12, scale = 2)
private BigDecimal unitPrice;

@Column(name = "sku_code", unique = true, length = 32, updatable = false)
private String skuCode;`,
      `Generates: unit_price DECIMAL(12,2) NOT NULL, sku_code VARCHAR(32) UNIQUE`,
      ['@Column', 'DDL Mapping'],
    ],
    [
      '@Transient',
      '@Transient Annotation',
      '@Transient marks a field in an entity class so JPA ignores it and neither persists it to the database nor reads it from SQL results.',
      ['Useful for computed values, temporary UI flags, or sensitive non-persisted fields.', 'Use jakarta.persistence.Transient (not java.beans.Transient).', 'The Java transient keyword also skips serialization and JPA persistence.'],
      `@Entity
public class OrderItem {
    @Id private Long id;
    private int quantity;
    private BigDecimal price;

    @Transient
    public BigDecimal getLineTotal() {
        return price.multiply(BigDecimal.valueOf(quantity));
    }
}`,
      `lineTotal is computed in Java and never created as a DB column`,
      ['@Transient', 'Entity Fields'],
    ],
    [
      '@Enumerated',
      '@Enumerated Annotation',
      '@Enumerated maps a Java enum field to a database column either as its string name (EnumType.STRING) or integer position (EnumType.ORDINAL).',
      ['Always prefer EnumType.STRING so reordering enum constants never corrupts DB data.', 'EnumType.ORDINAL is the default and stores 0, 1, 2 — fragile when enums evolve.', 'Combine with @Column(length = 30) for clean schema sizing.'],
      `public enum OrderStatus { PENDING, APPROVED, SHIPPED }

@Entity
public class Order {
    @Id private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private OrderStatus status = OrderStatus.PENDING;
}`,
      `Stores 'PENDING', 'APPROVED', or 'SHIPPED' as VARCHAR(20)`,
      ['@Enumerated', 'EnumType.STRING'],
    ],
    [
      'JpaRepository',
      'JpaRepository Interface',
      'JpaRepository<T, ID> is the primary Spring Data JPA repository interface providing full CRUD, pagination, sorting, batch deletes, and flush operations.',
      ['Extends ListCrudRepository and ListPagingAndSortingRepository.', 'Adds flush(), saveAndFlush(), deleteAllInBatch(), and getReferenceById().', 'Returns List<T> directly from findAll() instead of Iterable<T>.'],
      `public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
}`,
      `ProductRepository inherits save, findById, findAll, deleteById, flush, Pageable`,
      ['JpaRepository', 'Spring Data JPA'],
    ],
    [
      'CrudRepository',
      'CrudRepository Interface',
      'CrudRepository<T, ID> is the minimal Spring Data interface defining basic Create, Read, Update, and Delete methods returning Iterable.',
      ['Use when you want only basic CRUD without JPA-specific flush/batch methods.', 'Methods include save, saveAll, findById, existsById, findAll, count, deleteById.', 'JpaRepository is generally preferred in JPA apps for List return types and paging.'],
      `public interface TagRepository extends CrudRepository<Tag, Long> {
    Optional<Tag> findByName(String name);
}`,
      `Exposes basic CRUD methods without flush() or Pageable overloads`,
      ['CrudRepository', 'Spring Data'],
    ],
    [
      'PagingAndSortingRepository',
      'PagingAndSortingRepository',
      'PagingAndSortingRepository<T, ID> adds findAll(Sort) and findAll(Pageable) methods to retrieve data in sorted order or paginated slices.',
      ['In Spring Data 3+, it no longer extends CrudRepository directly (pair with ListCrudRepository or use JpaRepository).', 'Essential for large tables to avoid loading millions of rows into memory.', 'Generates SQL ORDER BY and LIMIT/OFFSET automatically.'],
      `Page<Product> page = productRepo.findAll(
    PageRequest.of(0, 10, Sort.by("price").descending())
);`,
      `Executes: SELECT ... ORDER BY price DESC LIMIT 10 OFFSET 0`,
      ['PagingAndSortingRepository', 'Pagination', 'Sort'],
    ],
    [
      'save()',
      'Repository save() Method',
      'save(entity) persists a new entity (SQL INSERT) or merges an existing detached entity (SQL UPDATE) and returns the managed instance.',
      ['If the @Id is null/new, calls EntityManager.persist() -> INSERT.', 'If the @Id already exists, calls EntityManager.merge() -> SELECT + UPDATE.', 'Always use the returned entity instance because merge returns a new managed copy.'],
      `Product p = new Product("Laptop", new BigDecimal("75000"));
Product saved = productRepo.save(p);
System.out.println("Generated ID: " + saved.getId());`,
      `Generated ID: 1`,
      ['save()', 'persist', 'merge'],
    ],
    [
      'findById()',
      'Repository findById() Method',
      'findById(id) retrieves a single entity by its primary key wrapped in Optional<T>, avoiding NullPointerException when no row matches.',
      ['Returns Optional.empty() when the ID does not exist in the database.', 'Pair with .orElseThrow(() -> new ResourceNotFoundException(...)) in services.', 'Unlike getReferenceById(), findById() executes the SELECT immediately.'],
      `Product product = productRepo.findById(10L)
    .orElseThrow(() -> new IllegalArgumentException("Product not found: 10"));`,
      `Selects row where id = 10 or throws IllegalArgumentException`,
      ['findById()', 'Optional'],
    ],
    [
      'findAll()',
      'Repository findAll() Method',
      'findAll() returns all rows of an entity table as a List<T>, with overloads accepting Sort, Pageable, or Example.',
      ['Avoid calling unpaginated findAll() on large production tables.', 'Use findAll(Pageable) in REST APIs to cap response sizes safely.', 'findAllById(ids) fetches multiple records in a single SQL IN query.'],
      `List<Product> sorted = productRepo.findAll(Sort.by("name").ascending());
Page<Product> firstPage = productRepo.findAll(PageRequest.of(0, 20));`,
      `Returns sorted list or page of up to 20 products`,
      ['findAll()', 'Pageable', 'Sort'],
    ],
    [
      'deleteById()',
      'Repository deleteById() Method',
      'deleteById(id) deletes the entity matching the given primary key from the database, triggering entity lifecycle/cascade rules.',
      ['Fetches the entity first (if present) and calls EntityManager.remove().', 'Does not throw if ID is missing in Spring Data JPA 3.x (silently no-ops).', 'For bulk deletion without loading entities, use @Modifying @Query or deleteAllInBatch().'],
      `productRepo.deleteById(42L);`,
      `Hibernate: delete from product where id=? (42)`,
      ['deleteById()', 'CRUD'],
    ],
    [
      'Derived Query Methods',
      'Derived Query Methods',
      'Spring Data JPA parses method names in repository interfaces (like findByStatusAndTotalGreaterThan) and automatically builds the corresponding JPQL query at startup.',
      ['Supports keywords: By, And, Or, Between, LessThan, GreaterThan, Like, Containing, In, OrderBy.', 'Method names are validated at startup — typos fail fast before runtime.', 'Keep method names readable; switch to @Query when conditions exceed 2–3 fields.'],
      `public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByStatusAndTotalAmountGreaterThanOrderByCreatedAtDesc(
        OrderStatus status, BigDecimal minAmount
    );
    boolean existsByOrderNumber(String orderNumber);
}`,
      `Generates JPQL: SELECT o FROM Order o WHERE o.status = ?1 AND o.totalAmount > ?2 ORDER BY o.createdAt DESC`,
      ['Derived Queries', 'Spring Data JPA'],
    ],
    [
      'Custom Repository Queries',
      'Custom Repository Queries',
      'When derived method names become too long or complex, custom queries can be written using @Query (JPQL/SQL), Specifications, or custom repository fragments.',
      ['@Query handles most complex joins, projections, and aggregations cleanly.', 'JpaSpecificationExecutor enables dynamic search filters.', 'Custom fragment interfaces (Impl suffix) allow mixing EntityManager/Criteria API.'],
      `public interface OrderRepository extends JpaRepository<Order, Long>, JpaSpecificationExecutor<Order> {
    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.vendorId = :vendorId")
    BigDecimal sumTotalByVendor(@Param("vendorId") Long vendorId);
}`,
      `Returns aggregated sum for the specified vendor`,
      ['Custom Queries', 'JpaSpecificationExecutor'],
    ],
    [
      '@Query',
      '@Query Annotation',
      '@Query declares an explicit JPQL or native SQL query directly on a repository method, decoupling query logic from the method name.',
      ['Supports named parameters (:param) with @Param or positional (?1).', 'Set nativeQuery = true to write vendor-specific SQL.', 'Validates JPQL syntax at application startup.'],
      `@Query("SELECT u FROM User u WHERE LOWER(u.email) LIKE LOWER(CONCAT('%', :domain))")
List<User> findByEmailDomain(@Param("domain") String domain);`,
      `Executes case-insensitive suffix search on user emails`,
      ['@Query', '@Param', 'JPQL'],
    ],
    [
      'JPQL',
      'JPQL (Jakarta Persistence Query Language)',
      'JPQL is an object-oriented query language similar to SQL, but it queries JPA entity names and Java field names rather than database table and column names.',
      ['Portable across MySQL, PostgreSQL, Oracle, and SQL Server.', 'Supports JOIN FETCH to load associations in one query and constructor projections (SELECT new DTO(...)).', 'Uses entity class names (case-sensitive) instead of SQL table names.'],
      `@Query("SELECT new com.app.dto.UserSummary(u.id, u.name) FROM User u WHERE u.active = true")
List<UserSummary> findActiveSummaries();`,
      `Executes SQL SELECT id, name FROM users WHERE active = 1 and maps directly to UserSummary DTO`,
      ['JPQL', 'DTO Projection'],
    ],
    [
      'Native SQL Queries',
      'Native SQL Queries in Spring Data JPA',
      'Native queries (@Query(nativeQuery = true)) execute raw database-specific SQL when you need window functions, CTEs, or vendor extensions not supported by JPQL.',
      ['References actual SQL table and column names.', 'Requires a countQuery when combined with Pageable.', 'Can map results to interface-based projections or entities.'],
      `@Query(
    value = "SELECT * FROM orders WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)",
    nativeQuery = true
)
List<Order> findRecentOrdersLast7Days();`,
      `Runs raw MySQL query directly against the orders table`,
      ['Native SQL', '@Query', 'nativeQuery'],
    ],
    [
      '@Modifying',
      '@Modifying Annotation',
      '@Modifying marks a @Query method that performs an INSERT, UPDATE, or DELETE rather than a SELECT, and must run inside a transaction.',
      ['Always combine with @Transactional.', 'Set clearAutomatically = true so the persistence context does not return stale cached entities.', 'Returns int or void indicating affected row count.'],
      `@Modifying(clearAutomatically = true)
@Transactional
@Query("UPDATE User u SET u.active = false WHERE u.lastLogin < :cutoff")
int deactivateInactiveUsers(@Param("cutoff") LocalDateTime cutoff);`,
      `Executes bulk UPDATE and returns number of deactivated rows`,
      ['@Modifying', '@Transactional', 'Bulk Update'],
    ],
    [
      'Pagination',
      'Pagination in Spring Data JPA',
      'Pagination splits large query results into fixed-size pages using Pageable (PageRequest.of(page, size)) and returns Page<T> or Slice<T>.',
      ['Page<T> runs a second COUNT(*) query to provide totalElements and totalPages.', 'Slice<T> skips COUNT(*) and only checks hasNext() — faster for infinite scroll.', 'Zero-based page index: page = 0 is the first page.'],
      `@GetMapping("/products")
public Page<Product> list(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size) {
    return productRepo.findAll(PageRequest.of(page, size));
}`,
      `{ "content": [...], "totalElements": 142, "totalPages": 15, "number": 0, "size": 10 }`,
      ['Pageable', 'PageRequest', 'Page'],
    ],
    [
      'Sorting',
      'Sorting in Spring Data JPA',
      'Sorting orders query results dynamically using Sort.by(...) either standalone or embedded inside PageRequest.',
      ['Supports multi-column sorting and Sort.Direction.ASC / DESC.', 'Whitelist allowed sort fields in REST controllers to prevent invalid property errors.', 'Can also be passed directly as a Sort parameter in Spring MVC endpoints.'],
      `Sort sort = Sort.by(Sort.Order.desc("createdAt"), Sort.Order.asc("name"));
List<Product> items = productRepo.findAll(sort);`,
      `Executes: SELECT ... ORDER BY created_at DESC, name ASC`,
      ['Sort', 'ORDER BY'],
    ],
  ]),
  ...buildSbPhase(7, 'Phase 7: Entity Relationships & Mapping', 'Intermediate', [
    [
      'One-to-One Mapping',
      'One-to-One Relationship Mapping',
      'A One-to-One relationship links exactly one entity instance to one instance of another entity, such as User and UserProfile.',
      ['One side owns the foreign key column (@JoinColumn).', 'The inverse side uses mappedBy to avoid creating duplicate foreign keys.', 'Often used to split rarely accessed columns or blobs into a separate table.'],
      `@Entity
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "profile_id", referencedColumnName = "id")
    private UserProfile profile;
}`,
      `Table user gets foreign key column profile_id referencing user_profile(id)`,
      ['One-to-One', 'Relationships'],
    ],
    [
      'One-to-Many Mapping',
      'One-to-Many Relationship Mapping',
      'A One-to-Many relationship models a parent entity owning a collection of child entities, such as Department to Employees or Order to OrderItems.',
      ['Prefer bidirectional @OneToMany(mappedBy = "...") + @ManyToOne on the child.', 'Unidirectional @OneToMany without @JoinColumn creates an extra join table.', 'Default fetch type is LAZY.'],
      `@Entity
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();
}`,
      `Order holds List<OrderItem>; foreign key order_id lives on order_item table`,
      ['One-to-Many', 'mappedBy'],
    ],
    [
      'Many-to-One Mapping',
      'Many-to-One Relationship Mapping',
      'A Many-to-One relationship links multiple child records to a single parent record and is the owning side where the foreign key column resides.',
      ['Always holds the @JoinColumn in the child table.', 'Default fetch type in JPA is EAGER — switch to FetchType.LAZY for better performance.', 'Simplest and most efficient relationship to maintain in JPA.'],
      `@Entity
public class OrderItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;
}`,
      `order_item table stores order_id NOT NULL foreign key`,
      ['Many-to-One', '@JoinColumn'],
    ],
    [
      'Many-to-Many Mapping',
      'Many-to-Many Relationship Mapping',
      'A Many-to-Many relationship links multiple instances of one entity to multiple instances of another via an intermediary join table (e.g., Student and Course).',
      ['Uses @JoinTable on the owning side and mappedBy on the inverse side.', 'Prefer Set<T> over List<T> to avoid Hibernate deleting and reinserting all join rows.', 'If the join table needs extra columns (e.g., enrolledAt), model it as an explicit entity with two @ManyToOne links.'],
      `@Entity
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToMany
    @JoinTable(
        name = "student_courses",
        joinColumns = @JoinColumn(name = "student_id"),
        inverseJoinColumns = @JoinColumn(name = "course_id")
    )
    private Set<Course> courses = new HashSet<>();
}`,
      `Creates join table student_courses(student_id, course_id)`,
      ['Many-to-Many', '@JoinTable'],
    ],
    [
      '@OneToOne',
      '@OneToOne Annotation',
      '@OneToOne declares a single-valued association to another entity with 1:1 multiplicity.',
      ['Defaults to FetchType.EAGER — set fetch = FetchType.LAZY on optional associations when needed.', 'Use optional = false when the relationship is mandatory.', 'Can share primary keys with @MapsId for optimal 1:1 storage.'],
      `@OneToOne(fetch = FetchType.LAZY, optional = false)
@MapsId
private User user;`,
      `Shares the primary key column between profile and user`,
      ['@OneToOne', '@MapsId'],
    ],
    [
      '@OneToMany',
      '@OneToMany Annotation',
      '@OneToMany defines a collection-valued association where one parent references many child entities.',
      ['Always specify mappedBy on the parent in bidirectional mappings.', 'Initialize collections (= new ArrayList<>()) to avoid NullPointerExceptions.', 'Provide helper methods addItem()/removeItem() to keep both sides in sync.'],
      `public void addItem(OrderItem item) {
    items.add(item);
    item.setOrder(this);
}`,
      `Synchronizes both parent list and child foreign key reference`,
      ['@OneToMany', 'Sync Helpers'],
    ],
    [
      '@ManyToOne',
      '@ManyToOne Annotation',
      '@ManyToOne defines a single-valued association from many child entities to one parent entity.',
      ['Represents the foreign-key owning side in 1:N relationships.', 'Does not support mappedBy because it always owns the FK.', 'Best practice: explicitly set fetch = FetchType.LAZY.'],
      `@ManyToOne(fetch = FetchType.LAZY, optional = false)
@JoinColumn(name = "department_id")
private Department department;`,
      `Loads Department lazily only when getDepartment() is accessed`,
      ['@ManyToOne', 'FetchType.LAZY'],
    ],
    [
      '@ManyToMany',
      '@ManyToMany Annotation',
      '@ManyToMany defines a collection-valued association with N:M multiplicity between two entities.',
      ['Avoid CascadeType.REMOVE on @ManyToMany so deleting one Student does not delete shared Courses.', 'Use CascadeType.PERSIST and CascadeType.MERGE only if appropriate.', 'Ensure proper equals() and hashCode() when storing entities in a Set.'],
      `@ManyToMany(mappedBy = "courses")
private Set<Student> students = new HashSet<>();`,
      `Inverse side of Student <-> Course mapping without duplicating join table`,
      ['@ManyToMany', 'mappedBy'],
    ],
    [
      '@JoinColumn',
      '@JoinColumn Annotation',
      '@JoinColumn specifies the foreign key column name and constraints on the owning side of an entity association.',
      ['name defines the FK column in the current entity table.', 'referencedColumnName defaults to the target entity primary key.', 'foreignKey = @ForeignKey(name = "fk_...") names the DB constraint cleanly.'],
      `@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(
    name = "vendor_id",
    nullable = false,
    foreignKey = @ForeignKey(name = "fk_invoice_vendor")
)
private Vendor vendor;`,
      `Creates column vendor_id with constraint fk_invoice_vendor`,
      ['@JoinColumn', 'Foreign Key'],
    ],
    [
      '@JoinTable',
      '@JoinTable Annotation',
      '@JoinTable configures the intermediate link table used in @ManyToMany (or join-table @OneToMany) associations.',
      ['joinColumns references the owning entity PK.', 'inverseJoinColumns references the target entity PK.', 'Gives explicit control over table and column names in the database.'],
      `@JoinTable(
    name = "user_roles",
    joinColumns = @JoinColumn(name = "user_id"),
    inverseJoinColumns = @JoinColumn(name = "role_id")
)`,
      `Maps link table user_roles(user_id, role_id)`,
      ['@JoinTable', 'Many-to-Many'],
    ],
    [
      'Cascade Types',
      'JPA Cascade Types',
      'CascadeType propagates persistence operations (PERSIST, MERGE, REMOVE, REFRESH, DETACH, ALL) from a parent entity to its associated child entities.',
      ['CascadeType.ALL is ideal for parent-owned aggregates like Order -> OrderItems.', 'Never put CascadeType.REMOVE on @ManyToOne or @ManyToMany.', 'Saving the parent with CascadeType.PERSIST automatically saves new children.'],
      `@OneToMany(mappedBy = "order", cascade = {CascadeType.PERSIST, CascadeType.MERGE})
private List<OrderItem> items = new ArrayList<>();`,
      `orderRepo.save(order) automatically persists all attached OrderItems`,
      ['CascadeType', 'JPA'],
    ],
    [
      'Fetch Types',
      'JPA Fetch Types (LAZY vs EAGER)',
      'FetchType controls when JPA loads an associated entity or collection: immediately with the parent (EAGER) or on demand when accessed (LAZY).',
      ['JPA defaults: @OneToMany & @ManyToMany = LAZY; @ManyToOne & @OneToOne = EAGER.', 'Best practice: make ALL associations LAZY and fetch explicitly per query when needed.', 'EAGER loading causes unexpected joins and N+1 queries across endpoints.'],
      `@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "category_id")
private Category category;`,
      `Queries only the main table until category.getName() is called`,
      ['FetchType', 'LAZY', 'EAGER'],
    ],
    [
      'Lazy Loading',
      'Lazy Loading in Hibernate',
      'Lazy loading defers querying an associated entity or collection until the application actually accesses a property on it inside an active persistence context.',
      ['Hibernate injects a dynamic proxy subclass for lazy fields.', 'Accessing a lazy field outside an active @Transactional session throws LazyInitializationException.', 'Use JOIN FETCH or @EntityGraph when the caller needs the association after the service returns.'],
      `@Query("SELECT o FROM Order o JOIN FETCH o.items WHERE o.id = :id")
Optional<Order> findByIdWithItems(@Param("id") Long id);`,
      `Loads Order and its items in a single SQL JOIN without LazyInitializationException`,
      ['Lazy Loading', 'JOIN FETCH', 'EntityGraph'],
    ],
    [
      'Eager Loading',
      'Eager Loading in Hibernate',
      'Eager loading fetches an associated entity immediately whenever the parent entity is loaded, even if the caller never uses the related data.',
      ['Default for @ManyToOne and @OneToOne in JPA.', 'Can trigger cascading joins or extra SELECT statements on JPQL queries.', 'Use sparingly; prefer LAZY + targeted JOIN FETCH queries.'],
      `@OneToOne(fetch = FetchType.EAGER)
@JoinColumn(name = "settings_id")
private UserSettings settings;`,
      `Loads User and UserSettings together on every findById(userId)`,
      ['Eager Loading', 'FetchType.EAGER'],
    ],
    [
      'Bidirectional Mapping',
      'Bidirectional Entity Mapping',
      'In a bidirectional relationship, both entities hold references to each other, with one owning side (@JoinColumn) and one inverse side (mappedBy).',
      ['Only the owning side updates the foreign key in the database.', 'Always keep both Java references synchronized using helper methods.', 'Avoid infinite JSON recursion using DTOs or @JsonManagedReference/@JsonBackReference.'],
      `@Entity
public class Author {
    @Id private Long id;
    @OneToMany(mappedBy = "author")
    private List<Book> books = new ArrayList<>();
}`,
      `Allows navigating author.getBooks() and book.getAuthor()`,
      ['Bidirectional', 'mappedBy'],
    ],
    [
      'Unidirectional Mapping',
      'Unidirectional Entity Mapping',
      'In a unidirectional relationship, only one entity holds a reference to the other, keeping the domain model simpler and avoiding circular serialization issues.',
      ['Unidirectional @ManyToOne (child -> parent) is the cleanest and most performant pattern.', 'Reduces coupling when the parent does not need a collection of children.', 'Can always query children via childRepo.findByParentId(id).'],
      `@Entity
public class Comment {
    @Id private Long id;
    private String text;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "post_id")
    private Post post; // Post has no List<Comment>
}`,
      `Comment references Post; Post stays lightweight`,
      ['Unidirectional', 'Domain Modeling'],
    ],
    [
      'Entity Lifecycle',
      'JPA Entity Lifecycle & Callbacks',
      'A JPA entity transitions through four states—Transient, Managed (Persistent), Detached, and Removed—and supports lifecycle callback annotations.',
      ['Transient: newly constructed with new, not tracked by EntityManager.', 'Managed: tracked in persistence context; changes auto-flush on commit (dirty checking).', 'Callbacks: @PrePersist, @PostPersist, @PreUpdate, @PreRemove.'],
      `@Entity
public class AuditEntity {
    @Id private Long id;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() { createdAt = updatedAt = LocalDateTime.now(); }

    @PreUpdate
    void onUpdate() { updatedAt = LocalDateTime.now(); }
}`,
      `Automatically sets createdAt on INSERT and updatedAt on UPDATE`,
      ['Entity Lifecycle', '@PrePersist', '@PreUpdate'],
    ],
    [
      '@Embeddable',
      '@Embeddable Annotation',
      '@Embeddable defines a value-object class whose fields are stored inline as columns in the owning entity table rather than in a separate table.',
      ['Ideal for reusable value objects like Address, Money, or AuditInfo.', 'Does not have its own @Id or lifecycle.', 'Can be reused across multiple entities (Customer, Warehouse, Vendor).'],
      `@Embeddable
public class Address {
    private String street;
    private String city;
    private String zipCode;
}`,
      `No separate address table is created`,
      ['@Embeddable', 'Value Object'],
    ],
    [
      '@Embedded',
      '@Embedded Annotation',
      '@Embedded embeds an @Embeddable value object inside an entity, with @AttributeOverrides available if the same embeddable appears twice.',
      ['Flattens fields of Address directly into the parent table.', 'Use @AttributeOverride to rename columns when embedding billingAddress and shippingAddress.', 'Keeps entity classes clean and modular.'],
      `@Entity
public class Customer {
    @Id private Long id;

    @Embedded
    private Address billingAddress;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "city", column = @Column(name = "ship_city"))
    })
    private Address shippingAddress;
}`,
      `customer table gets city and ship_city columns`,
      ['@Embedded', '@AttributeOverrides'],
    ],
    [
      '@MappedSuperclass',
      '@MappedSuperclass Annotation',
      '@MappedSuperclass defines a base class containing shared persistent fields (like id, createdAt, updatedBy) inherited by subclasses without creating a parent table.',
      ['Cannot be queried directly with JPQL or annotated with @Entity.', 'Subclasses each get their own table containing all inherited columns.', 'Great for common audit fields combined with Spring Data @EnableJpaAuditing.'],
      `@MappedSuperclass
public abstract class BaseEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDateTime createdAt;
}

@Entity
public class Product extends BaseEntity {
    private String name;
}`,
      `product table contains id, created_at, and name columns`,
      ['@MappedSuperclass', 'Inheritance'],
    ],
    [
      'Orphan Removal',
      'Orphan Removal (orphanRemoval = true)',
      'orphanRemoval = true on @OneToMany or @OneToOne automatically deletes child entities from the database when they are removed from the parent collection or unlinked.',
      ['Unlike CascadeType.REMOVE (which only deletes when the parent is deleted), orphanRemoval deletes when the child is detached from the parent.', 'Requires the child to have no other owners.', 'Works cleanly with parent.getItems().remove(item).'],
      `@OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
private List<OrderItem> items = new ArrayList<>();

// Calling order.getItems().remove(0) deletes that OrderItem row on commit`,
      `Hibernate: delete from order_item where id=?`,
      ['orphanRemoval', 'Cascade'],
    ],
    [
      'N+1 Query Problem',
      'The N+1 Query Problem & Solutions',
      'The N+1 problem occurs when fetching N parent entities executes 1 query for the parents plus N separate queries to load each parent’s lazy child association.',
      ['Severe performance bottleneck under load.', 'Fix 1: JPQL JOIN FETCH (SELECT o FROM Order o JOIN FETCH o.items).', 'Fix 2: @EntityGraph(attributePaths = {"items"}) or @BatchSize(size = 25).'],
      `@EntityGraph(attributePaths = {"items"})
List<Order> findByCustomerId(Long customerId);`,
      `Executes 1 JOIN query instead of 1 + N queries`,
      ['N+1 Problem', 'JOIN FETCH', '@EntityGraph'],
    ],
  ]),
  ...buildSbPhase(8, 'Phase 8: Validation & Exception Handling', 'Intermediate', [
    [
      'Bean Validation',
      'Bean Validation Overview',
      'Bean Validation is a declarative standard for validating Java object fields using annotations (like @NotBlank, @Min, @Email) before business logic executes.',
      ['Centralizes validation rules directly on DTOs and request models.', 'Eliminates repetitive if/else validation code in controllers and services.', 'Integrates automatically with Spring MVC and Spring Data JPA.'],
      `public record CreateUserRequest(
    @NotBlank String name,
    @Email String email,
    @Min(18) int age
) {}`,
      `Validates name, email, and age declaratively before controller method runs`,
      ['Bean Validation', 'DTO'],
    ],
    [
      'Jakarta Validation',
      'Jakarta Validation (spring-boot-starter-validation)',
      'Jakarta Validation (jakarta.validation) is the modern namespace (formerly javax.validation) implemented by Hibernate Validator in Spring Boot 3+.',
      ['Add spring-boot-starter-validation to pom.xml to enable Hibernate Validator.', 'Provides standard constraints plus Hibernate extras like @URL and @CreditCardNumber.', 'Supports message interpolation from messages.properties.'],
      `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>`,
      `Enables jakarta.validation.constraints.* and automatic MethodArgumentNotValidException`,
      ['Jakarta Validation', 'Hibernate Validator'],
    ],
    [
      '@Valid',
      '@Valid Annotation',
      '@Valid triggers Bean Validation on a @RequestBody DTO or nested object graph when a controller endpoint receives a request.',
      ['If validation fails, Spring throws MethodArgumentNotValidException (HTTP 400).', 'Also placed on nested DTO fields to cascade validation into child objects.', 'Does not support validation groups — use @Validated for groups.'],
      `@PostMapping("/users")
public ResponseEntity<UserDto> create(@Valid @RequestBody CreateUserRequest req) {
    return ResponseEntity.status(HttpStatus.CREATED).body(userService.create(req));
}`,
      `Invalid payload returns 400 Bad Request before create() executes`,
      ['@Valid', '@RequestBody'],
    ],
    [
      '@Validated',
      '@Validated Annotation',
      '@Validated is Spring’s extension of @Valid that supports validation groups (e.g., OnCreate vs OnUpdate) and method-level validation on @PathVariable/@RequestParam.',
      ['Place @Validated at the class level on @RestController or @Service.', 'Enables validating @RequestParam @Min(1) int page.', 'Throws ConstraintViolationException for path/query parameter failures.'],
      `@RestController
@Validated
public class ProductController {
    @GetMapping("/products/{id}")
    public Product getById(@PathVariable @Min(1) Long id) {
        return service.findById(id);
    }
}`,
      `GET /products/0 throws ConstraintViolationException`,
      ['@Validated', 'Validation Groups'],
    ],
    [
      '@NotNull',
      '@NotNull Constraint',
      '@NotNull ensures a field is not null, while still allowing empty strings ("") or empty collections ([]).',
      ['Use for numbers, booleans, dates, enums, and nested objects.', 'For Strings, prefer @NotBlank instead of @NotNull.', 'Supports custom error message via message = "...".'],
      `@NotNull(message = "Vendor ID is required")
private Long vendorId;`,
      `Rejects null vendorId with "Vendor ID is required"`,
      ['@NotNull', 'Validation'],
    ],
    [
      '@NotBlank',
      '@NotBlank Constraint',
      '@NotBlank validates that a String is not null, not empty (""), and contains at least one non-whitespace character.',
      ['Only applicable to CharSequence / String fields.', 'The standard choice for names, titles, codes, and passwords.', 'Trims whitespace during length check.'],
      `@NotBlank(message = "Invoice number cannot be blank")
private String invoiceNumber;`,
      `Rejects null, "", and "   "`,
      ['@NotBlank', 'String Validation'],
    ],
    [
      '@NotEmpty',
      '@NotEmpty Constraint',
      '@NotEmpty validates that a String, Collection, Map, or Array is not null and has size/length greater than 0.',
      ['Allows whitespace-only Strings ("   "), unlike @NotBlank.', 'Ideal for @RequestBody lists such as List<OrderItemDto> items.', 'Prevents empty arrays from being submitted.'],
      `@NotEmpty(message = "Order must contain at least one item")
@Valid
private List<OrderItemDto> items;`,
      `Rejects null or [] with "Order must contain at least one item"`,
      ['@NotEmpty', 'Collection Validation'],
    ],
    [
      '@Size',
      '@Size Constraint',
      '@Size validates that the length of a String or size of a Collection/Map/Array falls between min and max (inclusive).',
      ['Null values are considered valid by @Size — combine with @NotBlank or @NotNull.', 'Defaults to min = 0, max = Integer.MAX_VALUE.', 'Useful for password length, remarks, and batch limits.'],
      `@NotBlank
@Size(min = 8, max = 64, message = "Password must be 8 to 64 characters")
private String password;`,
      `Rejects "abc" (length 3) with "Password must be 8 to 64 characters"`,
      ['@Size', 'Validation'],
    ],
    [
      '@Min',
      '@Min Constraint',
      '@Min ensures a numeric field (int, long, BigDecimal, etc.) has a value greater than or equal to the specified minimum.',
      ['Only accepts integral minimum values; use @DecimalMin for decimals like 0.01.', 'Null values pass @Min unless paired with @NotNull.', 'Commonly used for quantities, ages, and page numbers.'],
      `@NotNull
@Min(value = 1, message = "Quantity must be at least 1")
private Integer quantity;`,
      `Rejects quantity = 0 or -5`,
      ['@Min', 'Numeric Validation'],
    ],
    [
      '@Max',
      '@Max Constraint',
      '@Max ensures a numeric field has a value less than or equal to the specified maximum.',
      ['Use @DecimalMax for fractional upper bounds.', 'Pairs naturally with @Min to bound ranges such as discount percentages (0–100).', 'Prevents integer overflow or unrealistic input values.'],
      `@Min(0)
@Max(value = 100, message = "Discount cannot exceed 100%")
private int discountPercent;`,
      `Rejects discountPercent = 120`,
      ['@Max', 'Numeric Validation'],
    ],
    [
      '@Email',
      '@Email Constraint',
      '@Email checks that a String follows a valid email address format.',
      ['Combine with @NotBlank if the email field is mandatory.', 'Supports optional regexp attribute for strict corporate domain rules.', 'Built into Jakarta Validation constraints.'],
      `@NotBlank(message = "Email is required")
@Email(message = "Please enter a valid email address")
private String email;`,
      `Rejects "user@invalid" or "not-an-email"`,
      ['@Email', 'Validation'],
    ],
    [
      '@Pattern',
      '@Pattern Constraint',
      '@Pattern validates that a String matches a specified Java regular expression (regexp).',
      ['Ideal for phone numbers, GST/PAN IDs, postal codes, and alphanumeric SKUs.', 'Always provide a clear user-friendly message instead of exposing raw regex.', 'Supports Regex flags like Pattern.Flag.CASE_INSENSITIVE.'],
      `@Pattern(regexp = "^[A-Z]{2}-[0-9]{4}$", message = "Code must match XX-1234")
private String warehouseCode;`,
      `Accepts "WH-1024", rejects "wh1024"`,
      ['@Pattern', 'Regex'],
    ],
    [
      'Custom Validation',
      'Creating a Custom Validation Annotation',
      'Custom validation lets you define your own reusable constraint annotation (e.g., @ValidPhone or @PasswordMatch) when built-in annotations are insufficient.',
      ['Requires an annotation interface annotated with @Constraint(validatedBy = ...).', 'Must declare message(), groups(), and payload() attributes.', 'Can target fields (ElementType.FIELD) or classes (ElementType.TYPE) for cross-field checks.'],
      `@Target({ElementType.FIELD})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = PhoneValidator.class)
public @interface ValidPhone {
    String message() default "Invalid 10-digit phone number";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}`,
      `Custom @ValidPhone annotation ready for any DTO field`,
      ['Custom Validation', '@Constraint'],
    ],
    [
      'Custom Validator',
      'Implementing ConstraintValidator',
      'A Custom Validator implements ConstraintValidator<Annotation, FieldType> to execute the validation logic inside isValid(value, context).',
      ['Spring automatically injects dependencies into ConstraintValidator classes if needed (e.g., checking DB uniqueness).', 'Return true for null if @NotNull is handled separately.', 'Can customize error fields using ConstraintValidatorContext.'],
      `public class PhoneValidator implements ConstraintValidator<ValidPhone, String> {
    @Override
    public boolean isValid(String value, ConstraintValidatorContext ctx) {
        if (value == null) return true;
        return value.matches("^[6-9]\\\\d{9}$");
    }
}`,
      `Returns true for "9876543210", false for "12345"`,
      ['ConstraintValidator', 'isValid'],
    ],
    [
      'Exception Handling',
      'Exception Handling in Spring Boot',
      'Spring Boot exception handling converts Java exceptions thrown during request processing into clean, predictable HTTP status codes and JSON error payloads.',
      ['Prevents raw stack traces from leaking to API clients.', 'Separates business error handling from controller happy-path code.', 'Supports local (@ExceptionHandler), global (@RestControllerAdvice), and ProblemDetail (RFC 7807).'],
      `// Controller stays clean without try-catch clutter
@GetMapping("/orders/{id}")
public OrderDto getOrder(@PathVariable Long id) {
    return orderService.getOrder(id); // Throws OrderNotFoundException if missing
}`,
      `Global handler catches OrderNotFoundException -> HTTP 404 JSON`,
      ['Exception Handling', 'REST API'],
    ],
    [
      'try-catch',
      'try-catch in Spring Services',
      'Local try-catch blocks in Spring Boot are used when you can recover from a failure, apply a fallback, or wrap a low-level technical exception into a domain exception.',
      ['Avoid try-catch in every controller method; use @RestControllerAdvice instead.', 'Never swallow exceptions silently without logging or rethrowing.', 'Note: catching an exception inside @Transactional prevents automatic rollback unless rethrown.'],
      `public void syncExternalData() {
    try {
        erpClient.pushUpdate();
    } catch (RestClientException ex) {
        log.warn("ERP unreachable, queueing retry: {}", ex.getMessage());
        retryQueue.enqueue();
    }
}`,
      `Logs warning and queues retry instead of failing the whole request`,
      ['try-catch', 'Recovery'],
    ],
    [
      '@ExceptionHandler',
      '@ExceptionHandler Annotation',
      '@ExceptionHandler marks a method that handles one or more specific exception types and returns a custom HTTP response.',
      ['Can live inside a single controller (local) or inside @RestControllerAdvice (global).', 'Accepts the exception instance and optional HttpServletRequest as parameters.', 'Supports handling multiple classes: @ExceptionHandler({FooException.class, BarException.class}).'],
      `@ExceptionHandler(ResourceNotFoundException.class)
public ResponseEntity<ApiError> handleNotFound(ResourceNotFoundException ex) {
    return ResponseEntity.status(HttpStatus.NOT_FOUND)
        .body(new ApiError(404, ex.getMessage(), Instant.now()));
}`,
      `HTTP 404 Not Found with JSON { "status": 404, "message": "...", "timestamp": "..." }`,
      ['@ExceptionHandler', 'ResponseEntity'],
    ],
    [
      '@ControllerAdvice',
      '@ControllerAdvice Annotation',
      '@ControllerAdvice is a specialization of @Component that applies @ExceptionHandler, @InitBinder, and @ModelAttribute globally across all controllers.',
      ['Originally designed for MVC view controllers returning HTML/ModelAndView.', 'Can be scoped by package: @ControllerAdvice(basePackages = "com.app.web").', 'For REST APIs returning JSON, @RestControllerAdvice is preferred.'],
      `@ControllerAdvice
public class WebErrorAdvice {
    @ExceptionHandler(Exception.class)
    public String errorPage(Exception ex, Model model) {
        model.addAttribute("error", ex.getMessage());
        return "error";
    }
}`,
      `Renders templates/error.html for unhandled MVC exceptions`,
      ['@ControllerAdvice', 'Spring MVC'],
    ],
    [
      '@RestControllerAdvice',
      '@RestControllerAdvice Annotation',
      '@RestControllerAdvice combines @ControllerAdvice and @ResponseBody, making it the standard place to centralize JSON error responses for all REST controllers.',
      ['Eliminates duplicate @ExceptionHandler code across controllers.', 'Handles validation errors (MethodArgumentNotValidException), 404s, and fallback 500s.', 'Keeps controllers concise and focused on HTTP routing.'],
      `@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors()
            .forEach(err -> errors.put(err.getField(), err.getDefaultMessage()));
        return ResponseEntity.badRequest().body(errors);
    }
}`,
      `HTTP 400: { "email": "Please enter a valid email address" }`,
      ['@RestControllerAdvice', 'Validation Errors'],
    ],
    [
      'ResponseStatusException',
      'ResponseStatusException',
      'ResponseStatusException lets you throw an HTTP error status and reason programmatically without creating a dedicated exception class.',
      ['Great for quick prototyping or one-off HTTP status failures.', 'Supports HttpStatusCode and an optional cause exception.', 'Works out of the box with Spring Boot’s default error handling.'],
      `public UserDto findUser(Long id) {
    return userRepo.findById(id)
        .map(UserDto::from)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "User " + id + " not found"
        ));
}`,
      `Returns HTTP 404 with reason "User 99 not found"`,
      ['ResponseStatusException', 'HttpStatus'],
    ],
    [
      '@ResponseStatus',
      '@ResponseStatus Annotation',
      '@ResponseStatus maps a custom exception class (or controller/@ExceptionHandler method) to a specific HTTP status code.',
      ['When placed on a custom RuntimeException, Spring returns that status automatically.', 'Useful when you do not need a custom JSON body beyond Spring’s default error format.', 'On @ExceptionHandler methods, @ResponseStatus avoids wrapping in ResponseEntity.'],
      `@ResponseStatus(HttpStatus.CONFLICT)
public class DuplicateEmailException extends RuntimeException {
    public DuplicateEmailException(String email) {
        super("Email already registered: " + email);
    }
}`,
      `Throwing DuplicateEmailException returns HTTP 409 Conflict`,
      ['@ResponseStatus', 'HTTP Status'],
    ],
    [
      'Custom Exception Classes',
      'Custom Exception Classes',
      'Custom domain exceptions (extending RuntimeException) express business failures clearly (e.g., InsufficientStockException, InvalidTokenException) and carry domain context.',
      ['Extend RuntimeException so Spring @Transactional rolls back automatically on throw.', 'Attach meaningful error codes or identifiers for client debugging.', 'Handle them centrally in @RestControllerAdvice.'],
      `public class InsufficientStockException extends RuntimeException {
    private final String sku;
    public InsufficientStockException(String sku, int requested) {
        super("Insufficient stock for " + sku + ", requested: " + requested);
        this.sku = sku;
    }
    public String getSku() { return sku; }
}`,
      `Domain exception carries SKU and clear message to GlobalExceptionHandler`,
      ['Custom Exceptions', 'RuntimeException'],
    ],
    [
      'Global Exception Handling',
      'Global Exception Handling Architecture',
      'Global exception handling routes all domain, validation, security, and unexpected exceptions through a single @RestControllerAdvice component for consistent logging and API contracts.',
      ['Order handlers from most specific (NotFound, Validation) to generic (Exception.class).', 'Log unexpected 500 errors with stack trace, but return a safe generic message to clients.', 'Supports Spring Boot 3 ProblemDetail (RFC 7807) natively.'],
      `@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(Exception.class)
    public ProblemDetail handleUnexpected(Exception ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(
            HttpStatus.INTERNAL_SERVER_ERROR, "An unexpected error occurred"
        );
        pd.setTitle("Internal Server Error");
        return pd;
    }
}`,
      `Returns RFC 7807 ProblemDetail JSON on unhandled exceptions`,
      ['Global Exception Handling', 'ProblemDetail'],
    ],
    [
      'Standard Error Response',
      'Standard Error Response DTO',
      'A Standard Error Response DTO defines a uniform JSON structure (timestamp, status, error, message, path, fieldErrors) returned by every error endpoint in your API.',
      ['Frontend and mobile clients can parse errors reliably from one schema.', 'Include traceId or request path for faster production troubleshooting.', 'Avoid exposing internal SQL or class names in production responses.'],
      `public record ApiErrorResponse(
    Instant timestamp,
    int status,
    String error,
    String message,
    String path,
    Map<String, String> fieldErrors
) {}`,
      `{
  "timestamp": "2026-12-17T10:15:30Z",
  "status": 400,
  "error": "Validation Failed",
  "message": "1 field failed validation",
  "path": "/api/users",
  "fieldErrors": { "age": "must be >= 18" }
}`,
      ['ApiErrorResponse', 'REST Standards'],
    ],
  ]),
  ...buildSbPhase(9, 'Phase 9: Spring Boot Security', 'Production', [
    [
      'What is Spring Security?',
      'What is Spring Security?',
      'Spring Security is a powerful, customizable authentication and access-control framework that protects Spring Boot web apps and REST APIs against common attacks.',
      ['Provides authentication (who are you?) and authorization (what can you do?).', 'Built-in protection against CSRF, session fixation, clickjacking, and brute-force headers.', 'Adding spring-boot-starter-security secures all endpoints by default.'],
      `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>`,
      `All HTTP endpoints require authentication until configured otherwise`,
      ['Spring Security', 'AppSec'],
    ],
    [
      'Spring Security Architecture',
      'Spring Security Architecture',
      'Spring Security operates as a chain of Servlet Filters (DelegatingFilterProxy -> FilterChainProxy -> SecurityFilterChain) that intercept every HTTP request before it reaches DispatcherServlet.',
      ['SecurityContextHolder stores the authenticated Authentication object per thread.', 'AuthenticationManager delegates verification to AuthenticationProvider(s).', 'Unauthorized requests are stopped at the filter layer before hitting controllers.'],
      `// Request flow:
// Client -> FilterChainProxy -> SecurityFilterChain
//   -> JwtAuthFilter / UsernamePasswordAuthFilter
//   -> AuthorizationFilter -> DispatcherServlet -> @RestController`,
      `Security filters execute before any @RestController method`,
      ['FilterChainProxy', 'SecurityContextHolder'],
    ],
    [
      'Authentication',
      'Authentication in Spring Security',
      'Authentication verifies a caller’s identity using credentials such as username/password, JWT bearer tokens, API keys, or OAuth2 tokens.',
      ['Successful authentication populates SecurityContextHolder.getContext().setAuthentication(auth).', 'Authentication.getPrincipal() typically holds the UserDetails object.', 'Failed authentication triggers AuthenticationEntryPoint (HTTP 401 Unauthorized).'],
      `Authentication auth = SecurityContextHolder.getContext().getAuthentication();
String currentUsername = auth.getName();`,
      `currentUsername = "shubham@company.com"`,
      ['Authentication', 'Principal', '401'],
    ],
    [
      'Authorization',
      'Authorization in Spring Security',
      'Authorization determines whether an already-authenticated user has the required roles or permissions to access a URL route or invoke a method.',
      ['Configured via authorizeHttpRequests() in SecurityFilterChain or @PreAuthorize on methods.', 'Denied access triggers AccessDeniedHandler (HTTP 403 Forbidden).', 'Follow least-privilege: deny by default (.anyRequest().authenticated()).'],
      `http.authorizeHttpRequests(auth -> auth
    .requestMatchers("/api/auth/**").permitAll()
    .requestMatchers("/api/admin/**").hasRole("ADMIN")
    .anyRequest().authenticated()
);`,
      `Public /api/auth/**, ADMIN-only /api/admin/**, authenticated for all others`,
      ['Authorization', '403 Forbidden'],
    ],
    [
      'Security Filter Chain',
      'SecurityFilterChain Bean',
      'SecurityFilterChain is the Spring Boot 3+ bean-based configuration replacing WebSecurityConfigurerAdapter to define security rules, session policy, and custom filters.',
      ['Annotated with @Bean inside a @Configuration @EnableWebSecurity class.', 'Configures CSRF, CORS, stateless sessions, exception handling, and filter order.', 'Multiple SecurityFilterChain beans with @Order can secure different URL prefixes.'],
      `@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())
            .build();
    }
}`,
      `Stateless SecurityFilterChain registered for all HTTP requests`,
      ['SecurityFilterChain', '@EnableWebSecurity'],
    ],
    [
      'AuthenticationManager',
      'AuthenticationManager Bean',
      'AuthenticationManager is the core interface that processes an Authentication request (like UsernamePasswordAuthenticationToken) and returns a fully populated Authentication on success.',
      ['Expose it as a @Bean via AuthenticationConfiguration.getAuthenticationManager().', 'Used in login endpoints to validate username/password against UserDetailsService.', 'Throws BadCredentialsException if the password does not match.'],
      `@Bean
public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
    return config.getAuthenticationManager();
}

// In AuthController:
Authentication auth = authManager.authenticate(
    new UsernamePasswordAuthenticationToken(req.email(), req.password())
);`,
      `Verifies credentials via DaoAuthenticationProvider + PasswordEncoder`,
      ['AuthenticationManager', 'Login'],
    ],
    [
      'UserDetails',
      'UserDetails Interface',
      'UserDetails represents the core user information (username, encoded password, authorities, account status flags) required by Spring Security.',
      ['Decouples your database User entity from Spring Security internals.', 'Expose roles as GrantedAuthority (e.g., SimpleGrantedAuthority("ROLE_VENDOR")).', 'Controls accountLocked, enabled, and credentialsExpired flags.'],
      `public class CustomUserDetails implements UserDetails {
    private final User user;
    public CustomUserDetails(User user) { this.user = user; }
    @Override public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole()));
    }
    @Override public String getPassword() { return user.getPasswordHash(); }
    @Override public String getUsername() { return user.getEmail(); }
}`,
      `Adapts domain User entity into Spring Security UserDetails`,
      ['UserDetails', 'GrantedAuthority'],
    ],
    [
      'UserDetailsService',
      'UserDetailsService Interface',
      'UserDetailsService has a single method, loadUserByUsername(String username), used by DaoAuthenticationProvider to fetch user credentials from a database or directory.',
      ['Throw UsernameNotFoundException when no user exists for the given username.', 'Implement as a @Service backed by your UserRepository.', 'Spring Security automatically wires a single UserDetailsService bean.'],
      `@Service
public class AppUserDetailsService implements UserDetailsService {
    private final UserRepository userRepo;
    public AppUserDetailsService(UserRepository userRepo) { this.userRepo = userRepo; }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepo.findByEmail(email)
            .map(CustomUserDetails::new)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }
}`,
      `Loads user from DB during login or JWT validation`,
      ['UserDetailsService', 'DaoAuthenticationProvider'],
    ],
    [
      'PasswordEncoder',
      'PasswordEncoder Interface',
      'PasswordEncoder defines one-way password hashing (encode) and verification (matches) so plain-text passwords are never stored in the database.',
      ['Never store plain-text or reversible encrypted passwords.', 'Always declare a PasswordEncoder @Bean in your security configuration.', 'Supports BCrypt, Argon2, SCrypt, and DelegatingPasswordEncoder.'],
      `String hash = passwordEncoder.encode("Secret@123");
boolean valid = passwordEncoder.matches("Secret@123", hash); // true`,
      `hash = "$2a$10$...", valid = true`,
      ['PasswordEncoder', 'Hashing'],
    ],
    [
      'BCryptPasswordEncoder',
      'BCryptPasswordEncoder',
      'BCryptPasswordEncoder hashes passwords using the adaptive Blowfish-based BCrypt algorithm with an automatic per-password random salt.',
      ['Industry-standard default in Spring Security.', 'Strength parameter (default 10) controls computational cost against brute-force attacks.', 'Each call to encode() produces a different hash due to the random salt.'],
      `@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder(12);
}`,
      `Hashes passwords with cost factor 12 and random 128-bit salt`,
      ['BCryptPasswordEncoder', 'Salt'],
    ],
    [
      'In-Memory Authentication',
      'In-Memory Authentication',
      'In-memory authentication stores test users and roles directly in memory via InMemoryUserDetailsManager, ideal for demos, prototypes, or actuator-only internal tools.',
      ['Never use hardcoded in-memory credentials for production end-user logins.', 'Passwords must still be encoded with PasswordEncoder.', 'Useful for quick unit/integration tests.'],
      `@Bean
public UserDetailsService users(PasswordEncoder encoder) {
    UserDetails admin = User.builder()
        .username("admin")
        .password(encoder.encode("admin123"))
        .roles("ADMIN")
        .build();
    return new InMemoryUserDetailsManager(admin);
}`,
      `Creates in-memory user "admin" with ROLE_ADMIN`,
      ['InMemoryUserDetailsManager', 'Prototyping'],
    ],
    [
      'Database Authentication',
      'Database Authentication',
      'Database authentication verifies users against persisted rows in MySQL/PostgreSQL/SQL Server using JPA UserRepository, UserDetailsService, and BCryptPasswordEncoder.',
      ['DaoAuthenticationProvider automatically connects UserDetailsService + PasswordEncoder.', 'Supports dynamic user registration, password resets, and account locking.', 'Works identically for form login and REST /login endpoints.'],
      `@PostMapping("/api/auth/register")
public ResponseEntity<Void> register(@Valid @RequestBody RegisterReq req) {
    User user = new User(req.email(), passwordEncoder.encode(req.password()), "USER");
    userRepo.save(user);
    return ResponseEntity.status(HttpStatus.CREATED).build();
}`,
      `Persists BCrypt-hashed user in DB ready for AuthenticationManager`,
      ['Database Authentication', 'JPA'],
    ],
    [
      'Role-Based Authentication',
      'Role-Based Authentication (RBAC)',
      'Role-Based Access Control groups permissions into named roles (ADMIN, VENDOR, MANAGER) assigned to users during authentication and embedded in their authorities or JWT claims.',
      ['Spring Security prefixes roles with ROLE_ automatically when using hasRole("ADMIN").', 'hasAuthority("ROLE_ADMIN") checks the exact authority string without adding a prefix.', 'Store roles in a dedicated roles table or enum column.'],
      `// In UserDetails:
new SimpleGrantedAuthority("ROLE_" + user.getRole().name())`,
      `User receives authority "ROLE_VENDOR" upon authentication`,
      ['RBAC', 'hasRole'],
    ],
    [
      'Role-Based Authorization',
      'Role-Based Authorization Rules',
      'Role-Based Authorization restricts endpoints or actions based on the authenticated user’s assigned roles using URL matchers or method annotations.',
      ['Order requestMatchers from most specific to most general.', 'hasAnyRole("ADMIN", "MANAGER") grants access to multiple roles.', 'Returns 403 Forbidden if authenticated user lacks the required role.'],
      `http.authorizeHttpRequests(auth -> auth
    .requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
    .requestMatchers("/api/vendor/**").hasAnyRole("VENDOR", "ADMIN")
    .anyRequest().authenticated()
);`,
      `Only ADMIN can call DELETE; VENDOR or ADMIN can access /api/vendor/**`,
      ['Authorization', 'requestMatchers'],
    ],
    [
      'Method-Level Security',
      'Method-Level Security (@EnableMethodSecurity)',
      'Method-level security applies authorization checks directly on @Service or @RestController methods using annotations like @PreAuthorize, @PostAuthorize, and @Secured.',
      ['Enable by adding @EnableMethodSecurity on SecurityConfig.', 'Protects service methods even when called from non-HTTP entry points (schedulers, messaging).', 'Uses Spring Expression Language (SpEL) for fine-grained ownership checks.'],
      `@Configuration
@EnableMethodSecurity
public class SecurityConfig {
    // Enables @PreAuthorize, @PostAuthorize, @PreFilter, @PostFilter
}`,
      `Method security AOP interceptors active across all Spring beans`,
      ['@EnableMethodSecurity', 'AOP'],
    ],
    [
      '@PreAuthorize',
      '@PreAuthorize Annotation',
      '@PreAuthorize evaluates a SpEL expression before a method executes, blocking execution with AccessDeniedException (403) if the expression returns false.',
      ['Can check roles (hasRole) AND ownership (#userId == authentication.principal.id).', 'Most commonly used method-security annotation.', 'Supports calling custom security beans: @authz.isOwner(#id).'],
      `@PreAuthorize("hasRole('ADMIN') or #email == authentication.name")
public UserProfile getProfile(String email) {
    return profileRepo.findByEmail(email);
}`,
      `Allows ADMIN or the profile owner; rejects others with 403 Forbidden`,
      ['@PreAuthorize', 'SpEL'],
    ],
    [
      '@PostAuthorize',
      '@PostAuthorize Annotation',
      '@PostAuthorize runs after a method returns and evaluates a SpEL expression against the returnObject before sending it to the caller.',
      ['Useful when ownership can only be determined from the fetched entity itself.', 'Avoid using on methods that mutate data, since the method already ran.', 'References the returned value via returnObject.'],
      `@PostAuthorize("returnObject.vendorEmail == authentication.name or hasRole('ADMIN')")
public Invoice getInvoice(Long id) {
    return invoiceRepo.findById(id).orElseThrow();
}`,
      `Blocks returning an invoice belonging to another vendor`,
      ['@PostAuthorize', 'returnObject'],
    ],
    [
      'JWT Authentication',
      'JWT (JSON Web Token) Authentication',
      'JWT authentication is a stateless mechanism where the server signs a compact JSON token on login and the client sends it in the Authorization: Bearer <token> header on each request.',
      ['No server-side HTTP session state needed — scales horizontally.', 'Token has 3 Base64Url parts: Header.Payload.Signature.', 'Never put sensitive secrets (like passwords) inside the JWT payload since it is only Base64-encoded, not encrypted.'],
      `Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyQGV4YW1wbGUuY29tIn0.sig`,
      `Stateless bearer token validated on every API request`,
      ['JWT', 'Stateless Auth'],
    ],
    [
      'JWT Token Generation',
      'JWT Token Generation',
      'JWT generation builds claims (subject, roles, issuedAt, expiration) and signs them using HMAC-SHA256 (HS256) or RSA (RS256) with a secret/private key.',
      ['Use jjwt (io.jsonwebtoken) or Spring Security OAuth2 Nimbus JOSE.', 'Keep access token lifetimes short (e.g., 15–30 minutes).', 'Store signing keys in environment variables, never hardcoded in source.'],
      `public String generateToken(UserDetails user) {
    return Jwts.builder()
        .subject(user.getUsername())
        .claim("roles", user.getAuthorities().stream().map(GrantedAuthority::getAuthority).toList())
        .issuedAt(new Date())
        .expiration(new Date(System.currentTimeMillis() + 15 * 60 * 1000))
        .signWith(signingKey)
        .compact();
}`,
      `eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsInJvbGVzIjpbIlJPTEVfQURNSU4iXX0...`,
      ['JJWT', 'Token Generation'],
    ],
    [
      'JWT Token Validation',
      'JWT Token Validation',
      'JWT validation verifies the cryptographic signature, checks that the token has not expired, and extracts the username/subject and claims.',
      ['Rejects tampered, malformed, or expired tokens with JwtException.', 'Uses the same SecretKey (HS256) or PublicKey (RS256) used for signing.', 'Optionally checks token revocation/blacklist for logout support.'],
      `public Claims parseAndValidate(String token) {
    return Jwts.parser()
        .verifyWith(signingKey)
        .build()
        .parseSignedClaims(token)
        .getPayload();
}`,
      `Returns verified Claims or throws ExpiredJwtException / SignatureException`,
      ['JWT Validation', 'Signature'],
    ],
    [
      'JWT Filter',
      'Custom JWT OncePerRequestFilter',
      'A JWT filter extends OncePerRequestFilter to inspect the Authorization header once per request, validate the bearer token, and populate SecurityContextHolder.',
      ['Registered before UsernamePasswordAuthenticationFilter via http.addFilterBefore(...).', 'If no Bearer header is present, simply pass the request down the filter chain.', 'Clear SecurityContext or return 401 cleanly on invalid tokens.'],
      `@Component
public class JwtAuthFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        String header = req.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            String username = jwtService.extractUsername(token);
            if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                UserDetails user = userDetailsService.loadUserByUsername(username);
                if (jwtService.isValid(token, user)) {
                    var auth = new UsernamePasswordAuthenticationToken(user, null, user.getAuthorities());
                    SecurityContextHolder.getContext().setAuthentication(auth);
                }
            }
        }
        chain.doFilter(req, res);
    }
}`,
      `Authenticates user for the current request thread when Bearer token is valid`,
      ['OncePerRequestFilter', 'JwtAuthFilter'],
    ],
    [
      'Refresh Tokens',
      'Refresh Tokens Flow',
      'A refresh token is a long-lived, server-tracked credential used to mint new short-lived JWT access tokens without forcing the user to log in again.',
      ['Store refresh tokens hashed in the database with expiry and revoked flags.', 'Rotate refresh tokens on every use to detect token theft.', 'Send refresh tokens via HttpOnly, Secure cookies when serving browser apps.'],
      `@PostMapping("/api/auth/refresh")
public AuthResponse refresh(@RequestBody RefreshRequest req) {
    RefreshToken rt = refreshTokenService.verifyAndRotate(req.refreshToken());
    String newAccessToken = jwtService.generateToken(rt.getUser());
    return new AuthResponse(newAccessToken, rt.getToken());
}`,
      `Issues fresh 15-min access token and rotated refresh token`,
      ['Refresh Token', 'Token Rotation'],
    ],
    [
      'CORS Configuration',
      'CORS Configuration in Spring Security',
      'CORS (Cross-Origin Resource Sharing) controls which external frontend origins (e.g., http://localhost:5173) are permitted to call your Spring Boot API from a browser.',
      ['Enable http.cors(Customizer.withDefaults()) inside SecurityFilterChain so CORS runs before auth filters.', 'Never combine allowCredentials(true) with allowedOrigins("*").', 'Specify exact allowed methods and headers for production domains.'],
      `@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration cfg = new CorsConfiguration();
    cfg.setAllowedOrigins(List.of("http://localhost:5173"));
    cfg.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    cfg.setAllowedHeaders(List.of("Authorization", "Content-Type"));
    cfg.setAllowCredentials(true);
    var source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", cfg);
    return source;
}`,
      `Browser requests from http://localhost:5173 receive Access-Control-Allow-Origin`,
      ['CORS', 'CorsConfigurationSource'],
    ],
    [
      'CSRF Protection',
      'CSRF (Cross-Site Request Forgery) Protection',
      'CSRF protection prevents malicious websites from tricking a logged-in user’s browser into submitting unintended state-changing requests using ambient session cookies.',
      ['Keep CSRF enabled for session/cookie-based web apps (Thymeleaf, MVC forms).', 'Safe to disable for purely stateless APIs using Authorization: Bearer JWT headers.', 'For SPAs using cookies, use CookieCsrfTokenRepository.withHttpOnlyFalse().'],
      `// Stateless JWT API:
http.csrf(csrf -> csrf.disable());

// Cookie-authenticated SPA:
// http.csrf(csrf -> csrf.csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse()));`,
      `Stateless APIs disable CSRF; cookie apps enforce X-XSRF-TOKEN`,
      ['CSRF', 'Security'],
    ],
    [
      'OAuth 2.0 Fundamentals',
      'OAuth 2.0 & OIDC Fundamentals',
      'OAuth 2.0 is an authorization framework allowing applications to obtain scoped access (via Access Tokens) from an Authorization Server (Google, Keycloak, Auth0) without handling user passwords.',
      ['Key roles: Resource Owner, Client, Authorization Server, Resource Server.', 'Authorization Code Flow + PKCE is the standard for web and mobile apps.', 'Use spring-boot-starter-oauth2-resource-server to validate JWTs issued by external IdPs.'],
      `spring.security.oauth2.resourceserver.jwt.issuer-uri=https://accounts.google.com`,
      `Spring Boot automatically fetches JWKS public keys and validates OAuth2 JWTs`,
      ['OAuth 2.0', 'OIDC', 'Resource Server'],
    ],
  ]),
  ...buildSbPhase(10, 'Phase 10: Spring Boot Advanced Features', 'Production', [
    [
      'Spring Profiles',
      'Spring Profiles (dev, test, prod)',
      'Spring Profiles segregate configuration files and beans by environment (dev, staging, prod) so the same JAR runs anywhere without code changes.',
      ['Define profile-specific files: application-dev.yml, application-prod.yml.', 'Activate via spring.profiles.active=prod or -Dspring.profiles.active=dev.', 'Restrict beans to specific profiles with @Profile("dev").'],
      `# application-prod.yml
spring:
  jpa:
    show-sql: false
server:
  port: 8080`,
      `Started with active profile(s): [prod]`,
      ['Profiles', 'Environment'],
    ],
    [
      'Environment Variables',
      'Environment Variables in Spring Boot',
      'Spring Boot automatically maps OS environment variables (e.g., DB_PASSWORD or SPRING_DATASOURCE_URL) into application properties for secure secret injection.',
      ['Uppercase with underscores maps to dot-separated properties automatically.', 'Provide safe local defaults using \${ENV_VAR:defaultValue} syntax.', 'Keeps secrets out of Git repositories.'],
      `spring.datasource.url=\${DB_URL:jdbc:mysql://localhost:3306/app}
spring.datasource.password=\${DB_PASSWORD}`,
      `Reads DB_URL from OS env or falls back to localhost`,
      ['Environment Variables', 'Secrets'],
    ],
    [
      'Externalized Configuration',
      'Externalized Configuration & Precedence',
      'Externalized configuration lets you override packaged application.properties using command-line arguments, environment variables, or external config files beside the JAR.',
      ['Precedence (highest wins): CLI args > Env vars > external ./config/ > classpath application-{profile} > application.yml.', 'Allows ops teams to tune ports, pools, and URLs without rebuilding.', 'Supports spring.config.import for Kubernetes ConfigMaps or Vault.'],
      `java -jar app.jar --server.port=9090 --spring.profiles.active=prod`,
      `Overrides packaged port with 9090 at runtime`,
      ['Externalized Config', '12-Factor'],
    ],
    [
      'Configuration Properties',
      'Typed Configuration Properties',
      'Configuration properties bind hierarchical prefixes (e.g., app.jwt.*) from YAML/properties directly into strongly typed, validated Java objects or records.',
      ['Superior to scattering @Value annotations across dozens of classes.', 'Supports nested objects, Lists, Maps, and Duration types (15m, 30s).', 'Combine with @Validated to fail fast on startup if a required property is missing.'],
      `app:
  jwt:
    issuer: vendor-connect
    expiration: 15m`,
      `Binds app.jwt.* cleanly into a typed Java configuration class`,
      ['ConfigurationProperties', 'YAML'],
    ],
    [
      '@ConfigurationProperties',
      '@ConfigurationProperties Annotation',
      '@ConfigurationProperties(prefix = "...") binds external config keys into a Java class or immutable record, optionally validated with Jakarta Validation.',
      ['Register via @ConfigurationPropertiesScan on the main class or @EnableConfigurationProperties.', 'Supports relaxed binding (max-retries == maxRetries == MAX_RETRIES).', 'Immutable records with constructor binding are recommended in Spring Boot 3.'],
      `@Validated
@ConfigurationProperties(prefix = "app.jwt")
public record JwtProperties(
    @NotBlank String issuer,
    @NotNull Duration expiration
) {}`,
      `Inject JwtProperties directly via constructor in JwtService`,
      ['@ConfigurationProperties', '@Validated'],
    ],
    [
      'Conditional Beans',
      'Conditional Beans in Spring Boot',
      'Conditional annotations register a @Bean or @Configuration only when specific runtime conditions (properties, classes, missing beans) are satisfied.',
      ['Foundation of Spring Boot Auto-Configuration.', 'Prevents unused integrations from initializing in minimal environments.', 'Common conditions: @ConditionalOnProperty, @ConditionalOnMissingBean, @ConditionalOnClass.'],
      `@Bean
@ConditionalOnClass(name = "io.micrometer.core.instrument.MeterRegistry")
public MetricsFilter metricsFilter() {
    return new MetricsFilter();
}`,
      `Creates MetricsFilter bean only when Micrometer is on the classpath`,
      ['@Conditional', 'Auto-Configuration'],
    ],
    [
      '@ConditionalOnProperty',
      '@ConditionalOnProperty Annotation',
      '@ConditionalOnProperty enables or disables a bean based on the presence and value of a configuration property.',
      ['Ideal for feature flags, mock vs real email/SMS providers, and optional jobs.', 'matchIfMissing = false (default) skips the bean if property is absent.', 'havingValue checks the exact expected string value.'],
      `@Service
@ConditionalOnProperty(name = "app.email.provider", havingValue = "smtp")
public class SmtpEmailService implements EmailService {
    public void send(String to, String body) { /* SMTP logic */ }
}`,
      `Registers SmtpEmailService only when app.email.provider=smtp`,
      ['@ConditionalOnProperty', 'Feature Flags'],
    ],
    [
      '@ConditionalOnMissingBean',
      '@ConditionalOnMissingBean Annotation',
      '@ConditionalOnMissingBean creates a default fallback bean only if the application has not already defined its own custom bean of that type.',
      ['Allows library/starter authors to provide sensible defaults that users can override.', 'Override simply by declaring your own @Bean of the same interface.', 'Widely used throughout Spring Boot starters.'],
      `@Bean
@ConditionalOnMissingBean(EmailService.class)
public EmailService noopEmailService() {
    return (to, body) -> System.out.println("Mock email to " + to);
}`,
      `Uses noopEmailService unless a real EmailService bean exists`,
      ['@ConditionalOnMissingBean', 'Fallback Bean'],
    ],
    [
      'Spring Events',
      'Spring Application Events',
      'Spring Events implement the in-process Observer pattern, decoupling a publisher (e.g., OrderService) from listeners (email, audit, analytics).',
      ['Listeners run synchronously in the caller’s thread by default.', 'Use @TransactionalEventListener(phase = AFTER_COMMIT) to run only after DB commit succeeds.', 'Combine with @Async for non-blocking side effects.'],
      `public record OrderPlacedEvent(Long orderId, String customerEmail) {}`,
      `Lightweight event record ready to publish via ApplicationEventPublisher`,
      ['Spring Events', 'Decoupling'],
    ],
    [
      'ApplicationEventPublisher',
      'ApplicationEventPublisher',
      'ApplicationEventPublisher is the Spring interface injected into services to publish custom domain events to any registered listeners.',
      ['Inject ApplicationEventPublisher via constructor.', 'Call publishEvent(new OrderPlacedEvent(...)).', 'Keeps core business services clean of notification/audit dependencies.'],
      `@Service
public class OrderService {
    private final ApplicationEventPublisher publisher;
    public OrderService(ApplicationEventPublisher publisher) { this.publisher = publisher; }

    @Transactional
    public void placeOrder(Order order) {
        // save order...
        publisher.publishEvent(new OrderPlacedEvent(order.getId(), order.getEmail()));
    }
}`,
      `Publishes OrderPlacedEvent to all matching listeners`,
      ['ApplicationEventPublisher', 'Events'],
    ],
    [
      'ApplicationListener',
      'ApplicationListener & @EventListener',
      'Listeners react to published events either by implementing ApplicationListener<E> or (preferred) annotating a method with @EventListener or @TransactionalEventListener.',
      ['@EventListener is cleaner and supports SpEL condition filtering.', '@TransactionalEventListener avoids sending emails if the transaction rolls back.', 'Multiple listeners can subscribe to the same event independently.'],
      `@Component
public class OrderNotificationListener {
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void onOrderPlaced(OrderPlacedEvent event) {
        System.out.println("Sending confirmation for order " + event.orderId());
    }
}`,
      `Sending confirmation for order 1042 (only after DB commit)`,
      ['@EventListener', '@TransactionalEventListener'],
    ],
    [
      'Scheduling',
      'Task Scheduling in Spring Boot',
      'Spring’s built-in scheduler executes background jobs periodically (cleanup, report generation, sync) without external cron daemons.',
      ['Suitable for single-instance jobs; for multi-node clusters use ShedLock or Quartz to prevent duplicate runs.', 'Default scheduler uses a single thread — configure a ThreadPoolTaskScheduler for multiple jobs.', 'Methods must return void and accept no parameters.'],
      `# Configure thread pool size for scheduled tasks
spring.task.scheduling.pool.size=4`,
      `Allocates 4 threads for @Scheduled jobs`,
      ['Scheduling', 'Background Jobs'],
    ],
    [
      '@EnableScheduling',
      '@EnableScheduling Annotation',
      '@EnableScheduling activates Spring’s scheduled task execution capability when placed on the main @SpringBootApplication or a @Configuration class.',
      ['Without @EnableScheduling, @Scheduled methods are silently ignored.', 'Best placed on a dedicated SchedulingConfig class so tests can disable it easily.', 'Scans all Spring beans for @Scheduled methods.'],
      `@Configuration
@EnableScheduling
@ConditionalOnProperty(name = "app.scheduling.enabled", matchIfMissing = true)
public class SchedulingConfig {}`,
      `Enables @Scheduled jobs unless disabled in test profile`,
      ['@EnableScheduling', 'Configuration'],
    ],
    [
      '@Scheduled',
      '@Scheduled Annotation',
      '@Scheduled marks a method to run on a fixed delay, fixed rate, or cron expression.',
      ['fixedDelay waits N ms AFTER the previous run finishes.', 'fixedRate runs every N ms from the start of each run.', 'cron = "0 0 2 * * *" runs at 2:00 AM daily (6-field Spring cron: sec min hour day month weekday).'],
      `@Component
public class CleanupJob {
    @Scheduled(cron = "0 */15 * * * *")
    public void purgeExpiredTokens() {
        System.out.println("Purged expired tokens at " + Instant.now());
    }
}`,
      `Runs every 15 minutes automatically`,
      ['@Scheduled', 'Cron'],
    ],
    [
      'Asynchronous Processing',
      'Asynchronous Processing in Spring Boot',
      'Asynchronous processing offloads slow tasks (emails, PDF generation, webhook calls) onto a background thread pool so HTTP requests return immediately.',
      ['Requires @EnableAsync and @Async.', 'Customize TaskExecutor pool sizes (corePoolSize, maxPoolSize, queueCapacity).', 'Exceptions in void @Async methods are caught by AsyncUncaughtExceptionHandler.'],
      `spring.task.execution.pool.core-size=4
spring.task.execution.pool.max-size=16
spring.task.execution.pool.queue-capacity=100`,
      `Configures async thread pool for @Async methods`,
      ['Async', 'ThreadPoolTaskExecutor'],
    ],
    [
      '@EnableAsync',
      '@EnableAsync Annotation',
      '@EnableAsync enables Spring’s @Async proxy interception on a @Configuration class.',
      ['Without @EnableAsync, @Async methods run synchronously on the caller thread.', 'Only works when called from another bean (external call through Spring proxy).', 'Self-invocation inside the same class bypasses @Async.'],
      `@Configuration
@EnableAsync
public class AsyncConfig {}`,
      `Enables background execution for @Async methods`,
      ['@EnableAsync', 'Spring Proxy'],
    ],
    [
      '@Async',
      '@Async Annotation',
      '@Async executes the annotated method on a separate background thread, returning either void or CompletableFuture<T>.',
      ['Ideal for non-blocking notifications and parallel external API calls.', 'Note: SecurityContext and @Transactional are thread-local and do not automatically propagate to @Async threads.', 'Return CompletableFuture.completedFuture(result) when the caller needs the outcome.'],
      `@Service
public class MailService {
    @Async
    public CompletableFuture<Boolean> sendWelcomeEmail(String email) {
        // slow SMTP call...
        return CompletableFuture.completedFuture(true);
    }
}`,
      `HTTP controller returns 202 Accepted immediately while email sends in background`,
      ['@Async', 'CompletableFuture'],
    ],
    [
      'Caching',
      'Spring Cache Abstraction',
      'Spring’s cache abstraction stores frequently read, rarely changing data in memory or Redis, avoiding repeated expensive database or API calls.',
      ['Supports Caffeine (in-memory), Redis (distributed), EhCache, and ConcurrentMapCache.', 'Controlled declaratively via @Cacheable, @CachePut, and @CacheEvict.', 'Only caches when invoked via a Spring proxy from another bean.'],
      `spring.cache.type=caffeine
spring.cache.caffeine.spec=maximumSize=500,expireAfterWrite=10m`,
      `Configures bounded 10-minute Caffeine cache`,
      ['Caching', 'Caffeine', 'Redis'],
    ],
    [
      '@EnableCaching',
      '@EnableCaching Annotation',
      '@EnableCaching activates Spring’s annotation-driven cache management across the application context.',
      ['Place on @SpringBootApplication or CacheConfig.', 'Works with any CacheManager bean auto-configured by Spring Boot.', 'Ignored if @EnableCaching is omitted.'],
      `@Configuration
@EnableCaching
public class CacheConfig {}`,
      `Activates @Cacheable, @CachePut, and @CacheEvict proxies`,
      ['@EnableCaching', 'CacheManager'],
    ],
    [
      '@Cacheable',
      '@Cacheable Annotation',
      '@Cacheable checks the cache before executing a method; on a cache hit it returns the cached value immediately, and on a miss it runs the method and caches the result.',
      ['Specify cache name and key: @Cacheable(value = "products", key = "#id").', 'Use unless = "#result == null" to avoid caching null values.', 'Drastically reduces DB read load for catalog/master data.'],
      `@Cacheable(value = "products", key = "#id", unless = "#result == null")
public ProductDto getProduct(Long id) {
    return productRepo.findById(id).map(ProductDto::from).orElse(null);
}`,
      `1st call hits DB; subsequent calls return cached ProductDto in <1ms`,
      ['@Cacheable', 'Performance'],
    ],
    [
      '@CachePut',
      '@CachePut Annotation',
      '@CachePut always executes the method and updates the cache with the returned value, keeping the cache fresh after an update operation.',
      ['Use on update methods so the next @Cacheable read gets the latest data.', 'Ensure the key expression matches the corresponding @Cacheable key.', 'Never skip method execution (unlike @Cacheable).'],
      `@CachePut(value = "products", key = "#result.id()")
public ProductDto updateProduct(Long id, UpdateProductReq req) {
    Product updated = productRepo.save(...);
    return ProductDto.from(updated);
}`,
      `Saves updated product to DB and refreshes cache entry for id`,
      ['@CachePut', 'Cache Sync'],
    ],
    [
      '@CacheEvict',
      '@CacheEvict Annotation',
      '@CacheEvict removes one entry (or allEntries = true) from the cache when data is deleted or invalidated.',
      ['Prevents stale data after DELETE or bulk updates.', 'beforeInvocation = false (default) evicts only if the method succeeds without throwing.', 'allEntries = true clears the entire named cache.'],
      `@CacheEvict(value = "products", key = "#id")
public void deleteProduct(Long id) {
    productRepo.deleteById(id);
}`,
      `Deletes product from DB and evicts products::id from cache`,
      ['@CacheEvict', 'Cache Invalidation'],
    ],
    [
      'File Upload',
      'File Upload with MultipartFile',
      'Spring Boot handles HTTP multipart/form-data file uploads via MultipartFile, with configurable size limits in application.properties.',
      ['Validate file extension, MIME type, and size before saving.', 'Generate unique filenames (UUID) to prevent path traversal and overwrites.', 'Store files on object storage (S3/Azure Blob) or a dedicated volume, not inside the JAR.'],
      `@PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
public ResponseEntity<String> upload(@RequestParam("file") MultipartFile file) throws IOException {
    String safeName = UUID.randomUUID() + "_" + Path.of(file.getOriginalFilename()).getFileName();
    Files.copy(file.getInputStream(), Path.of("uploads", safeName));
    return ResponseEntity.ok(safeName);
}`,
      `Saves uploaded file safely to uploads/<uuid>_invoice.pdf`,
      ['MultipartFile', 'File Upload'],
    ],
    [
      'File Download',
      'File Download with Resource',
      'Spring Boot streams files back to clients using Resource (UrlResource / ByteArrayResource) with Content-Type and Content-Disposition headers.',
      ['Use Content-Disposition: attachment for forced download, or inline for browser PDF preview.', 'Sanitize paths with normalize().startsWith(rootDir) to block directory traversal.', 'Streams bytes efficiently without loading huge files into heap.'],
      `@GetMapping("/files/{filename}")
public ResponseEntity<Resource> download(@PathVariable String filename) throws MalformedURLException {
    Path file = Path.of("uploads").resolve(filename).normalize();
    Resource resource = new UrlResource(file.toUri());
    return ResponseEntity.ok()
        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\\"" + resource.getFilename() + "\\"")
        .body(resource);
}`,
      `HTTP 200 streaming file bytes with attachment download header`,
      ['Resource', 'File Download'],
    ],
    [
      'Email Integration',
      'Email Integration (JavaMailSender)',
      'spring-boot-starter-mail auto-configures JavaMailSender to send plain-text and HTML/attachment emails over SMTP.',
      ['Configure host, port, username, password, and TLS in application.yml.', 'Use SimpleMailMessage for plain text or MimeMessageHelper for HTML + attachments.', 'Always send emails inside @Async so SMTP latency does not block API calls.'],
      `@Service
public class EmailSender {
    private final JavaMailSender mailSender;
    public EmailSender(JavaMailSender mailSender) { this.mailSender = mailSender; }

    @Async
    public void sendSimple(String to, String subject, String text) {
        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setTo(to);
        msg.setSubject(subject);
        msg.setText(text);
        mailSender.send(msg);
    }
}`,
      `Sends email asynchronously via configured SMTP server`,
      ['JavaMailSender', 'SMTP'],
    ],
    [
      'Pagination and Sorting',
      'End-to-End Pagination, Filtering & Sorting',
      'Combining Pageable, Sort, and custom PageResponse DTOs provides consistent, scalable list APIs across controllers, services, and JPA repositories.',
      ['Return a clean DTO wrapper instead of Spring’s raw PageImpl JSON (which changes across versions).', 'Clamp max page size (e.g., Math.min(size, 100)) to prevent DoS queries.', 'Pair with @PageableDefault(size = 20, sort = "createdAt") for clean controller signatures.'],
      `@GetMapping("/api/invoices")
public PageResponse<InvoiceDto> list(
        @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
    Page<InvoiceDto> page = invoiceRepo.findAll(pageable).map(InvoiceDto::from);
    return PageResponse.of(page);
}`,
      `{ "items": [...], "page": 0, "size": 20, "totalItems": 84, "totalPages": 5 }`,
      ['Pageable', '@PageableDefault', 'PageResponse'],
    ],
  ]),
]
