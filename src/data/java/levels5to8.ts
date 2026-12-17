import { buildJavaLevel, type TopicTuple } from './shared'

const L5: TopicTuple[] = [
  [
    '1. Collection Framework Intro',
    'Collection Framework Introduction',
    'The Java Collections Framework (java.util) is a unified architecture for storing and manipulating groups of objects. It separates interfaces (List, Set, Queue, Map), concrete implementations (ArrayList, HashSet, HashMap), and algorithms (Collections.sort, binarySearch).',
    [
      'Reduces programming effort with battle-tested data structures.',
      'List, Set, and Queue extend Collection<E>; Map<K, V> is a separate root interface.',
      'Always program to the interface (List<String> list = new ArrayList<>()).',
    ],
    `import java.util.*;

public class CollectionIntro {
    public static void main(String[] args) {
        List<String> stack = new ArrayList<>(List.of("Java", "Spring", "React"));
        Collections.sort(stack);
        System.out.println("Sorted: " + stack);
    }
}`,
    'Sorted: [Java, React, Spring]',
  ],
  [
    '2. Iterable',
    'Iterable Interface',
    'java.lang.Iterable<T> is the root interface for all Collection types. Any class implementing Iterable<T> provides an iterator() method and can be traversed using the enhanced for-each loop (for (T item : collection)).',
    [
      'Provides iterator(), forEach(Consumer<? super T>), and spliterator().',
      'Keeps traversal decoupled from internal storage (array vs linked nodes).',
      'Collection<E> extends Iterable<E>.',
    ],
    `import java.util.List;

public class IterableDemo {
    public static void main(String[] args) {
        Iterable<String> outlets = List.of("CK Bangalore", "E-City", "Indiranagar");
        for (String outlet : outlets) {
            System.out.println("Outlet: " + outlet);
        }
    }
}`,
    'Outlet: CK Bangalore\nOutlet: E-City\nOutlet: Indiranagar',
  ],
  [
    '3. Collection',
    'Collection Interface',
    'java.util.Collection<E> defines the core contract shared by List, Set, and Queue: add(), remove(), size(), isEmpty(), contains(), clear(), toArray(), removeIf(), and stream().',
    [
      'Map does NOT extend Collection because maps store key-value pairs, not single elements.',
      'removeIf(Predicate) cleanly removes matching elements without ConcurrentModificationException.',
      'size() returns int count of elements.',
    ],
    `import java.util.*;

public class CollectionInterfaceDemo {
    public static void main(String[] args) {
        Collection<Integer> nums = new ArrayList<>(List.of(10, 25, 40, 15));
        nums.removeIf(n -> n < 20);
        System.out.println("Remaining: " + nums + " (size=" + nums.size() + ")");
    }
}`,
    'Remaining: [25, 40] (size=2)',
  ],
  [
    '4. List Interface',
    'List Interface',
    'List<E> is an ordered collection (sequence) that preserves insertion order, allows duplicate elements, and supports positional O(1)/O(n) access via zero-based indices (get, set, add, indexOf).',
    [
      'Allows null elements and duplicates.',
      'List.of(...) creates an unmodifiable immutable list (Java 9+).',
      'Primary implementations: ArrayList, LinkedList, CopyOnWriteArrayList.',
    ],
    `import java.util.*;

public class ListInterfaceDemo {
    public static void main(String[] args) {
        List<String> items = new ArrayList<>(List.of("Bun", "Milk", "Bun"));
        System.out.println("Index 1: " + items.get(1));
        System.out.println("All    : " + items);
    }
}`,
    'Index 1: Milk\nAll    : [Bun, Milk, Bun]',
  ],
  [
    '5. ArrayList',
    'ArrayList',
    'ArrayList is a resizable-array implementation of List. It offers O(1) random access by index and fast sequential iteration, growing its backing array capacity by 1.5x when full.',
    [
      'Default go-to List implementation for 90% of use cases.',
      'Appending at the end is amortized O(1); inserting/removing in the middle is O(n).',
      'Not thread-safe; wrap or use CopyOnWriteArrayList if shared concurrently.',
    ],
    `import java.util.ArrayList;

public class ArrayListDemo {
    public static void main(String[] args) {
        ArrayList<String> skus = new ArrayList<>();
        skus.add("A01");
        skus.add("B02");
        skus.set(1, "B05");
        System.out.println("SKUs: " + skus);
    }
}`,
    'SKUs: [A01, B05]',
  ],
  [
    '6. LinkedList',
    'LinkedList',
    'LinkedList is a doubly-linked list implementing both List and Deque. Each node holds data plus prev/next pointers, giving O(1) insertions/deletions at head or tail and O(n) index lookup.',
    [
      'Higher memory overhead per element than ArrayList due to node wrappers.',
      'Poor CPU cache locality compared to ArrayList.',
      'For queues/stacks, ArrayDeque is usually faster than LinkedList.',
    ],
    `import java.util.LinkedList;

public class LinkedListDemo {
    public static void main(String[] args) {
        LinkedList<String> queue = new LinkedList<>();
        queue.addFirst("Urgent-PO");
        queue.addLast("Normal-PO");
        System.out.println("First: " + queue.peekFirst() + " | All: " + queue);
    }
}`,
    'First: Urgent-PO | All: [Urgent-PO, Normal-PO]',
  ],
  [
    '7. Vector',
    'Vector (Legacy Synchronized List)',
    'Vector is a legacy Java 1.0 dynamic array whose methods are synchronized. Because coarse synchronization slows single-threaded access and still fails compound iterations, modern Java prefers ArrayList or CopyOnWriteArrayList.',
    [
      'Doubles capacity (2x) when resizing.',
      'Retained mainly for legacy API compatibility.',
      'Use Collections.synchronizedList(new ArrayList<>()) or CopyOnWriteArrayList instead.',
    ],
    `import java.util.Vector;

public class VectorDemo {
    public static void main(String[] args) {
        Vector<String> v = new Vector<>();
        v.add("Legacy-1");
        v.add("Legacy-2");
        System.out.println("Vector: " + v);
    }
}`,
    'Vector: [Legacy-1, Legacy-2]',
  ],
  [
    '8. Stack',
    'Stack (LIFO)',
    'Stack models Last-In-First-Out (LIFO) behavior with push(), pop(), and peek(). While java.util.Stack exists (extending Vector), modern Java recommends Deque<T> backed by ArrayDeque for stack operations.',
    [
      'push() adds to top; pop() removes and returns top; peek() inspects top.',
      'ArrayDeque is faster and not burdened by Vector synchronization.',
      'Used in undo/redo, bracket matching, and DFS traversal.',
    ],
    `import java.util.ArrayDeque;
import java.util.Deque;

public class StackDemo {
    public static void main(String[] args) {
        Deque<String> history = new ArrayDeque<>();
        history.push("Page-1");
        history.push("Page-2");
        System.out.println("Back to: " + history.pop());
        System.out.println("Current: " + history.peek());
    }
}`,
    'Back to: Page-2\nCurrent: Page-1',
  ],
  [
    '9. Set Interface',
    'Set Interface',
    'Set<E> represents an unordered or ordered collection of unique elements—duplicates are rejected automatically based on equals()/hashCode() or Comparator.',
    [
      'Does not support positional indexing (no get(i)).',
      'add() returns false if the element already exists.',
      'Implementations: HashSet (fastest), LinkedHashSet (ordered), TreeSet (sorted).',
    ],
    `import java.util.HashSet;
import java.util.Set;

public class SetInterfaceDemo {
    public static void main(String[] args) {
        Set<String> tags = new HashSet<>();
        System.out.println("Added 1st: " + tags.add("Dairy"));
        System.out.println("Added dup: " + tags.add("Dairy"));
    }
}`,
    'Added 1st: true\nAdded dup: false',
  ],
  [
    '10. HashSet',
    'HashSet',
    'HashSet stores unique elements internally in a HashMap (with a dummy value object). It offers O(1) average time for add, remove, and contains with no guaranteed iteration order.',
    [
      'Allows at most one null element.',
      'Relies on proper equals() and hashCode() implementations.',
      'Fastest general-purpose Set for deduplication and membership checks.',
    ],
    `import java.util.*;

public class HashSetDemo {
    public static void main(String[] args) {
        List<Integer> rawIds = List.of(10, 20, 10, 30, 20);
        Set<Integer> unique = new HashSet<>(rawIds);
        System.out.println("Unique count: " + unique.size() + ", Contains 20: " + unique.contains(20));
    }
}`,
    'Unique count: 3, Contains 20: true',
  ],
  [
    '11. LinkedHashSet',
    'LinkedHashSet',
    'LinkedHashSet extends HashSet by maintaining a doubly-linked list across all entries, preserving exact insertion order while keeping O(1) lookup and uniqueness.',
    [
      'Predictable insertion-order iteration.',
      'Slightly higher memory than HashSet due to next/prev links.',
      'Ideal for deduplicating lists while keeping original order.',
    ],
    `import java.util.*;

public class LinkedHashSetDemo {
    public static void main(String[] args) {
        Set<String> ordered = new LinkedHashSet<>(List.of("NEFT", "UPI", "NEFT", "RTGS"));
        System.out.println("Ordered unique: " + ordered);
    }
}`,
    'Ordered unique: [NEFT, UPI, RTGS]',
  ],
  [
    '12. TreeSet',
    'TreeSet',
    'TreeSet implements NavigableSet using a self-balancing Red-Black Tree. Elements are stored in sorted ascending order (natural Comparable or custom Comparator) with O(log n) add, remove, and search.',
    [
      'Does NOT allow null elements (throws NullPointerException on comparison).',
      'Provides range views: first(), last(), headSet(), tailSet(), subSet().',
      'Slightly slower than HashSet (O(log n) vs O(1)).',
    ],
    `import java.util.*;

public class TreeSetDemo {
    public static void main(String[] args) {
        TreeSet<Integer> sorted = new TreeSet<>(List.of(40, 10, 30, 20));
        System.out.println("Sorted: " + sorted);
        System.out.println("Min=" + sorted.first() + ", Max=" + sorted.last());
    }
}`,
    'Sorted: [10, 20, 30, 40]\nMin=10, Max=40',
  ],
  [
    '13. Queue Interface',
    'Queue Interface',
    'Queue<E> models First-In-First-Out (FIFO) processing. It provides two families of methods: throwing (add, remove, element) and safe non-throwing (offer, poll, peek).',
    [
      'Prefer offer/poll/peek: poll() returns null when empty instead of throwing.',
      'Common implementations: ArrayDeque, LinkedList, PriorityQueue.',
      'BlockingQueue extends Queue for thread-safe producer-consumer pipelines.',
    ],
    `import java.util.ArrayDeque;
import java.util.Queue;

public class QueueDemo {
    public static void main(String[] args) {
        Queue<String> jobs = new ArrayDeque<>();
        jobs.offer("OCR-Invoice-1");
        jobs.offer("OCR-Invoice-2");
        System.out.println("Processing: " + jobs.poll());
        System.out.println("Next      : " + jobs.peek());
    }
}`,
    'Processing: OCR-Invoice-1\nNext      : OCR-Invoice-2',
  ],
  [
    '14. PriorityQueue',
    'PriorityQueue',
    'PriorityQueue orders elements by priority (smallest natural value or custom Comparator at the head) using a binary heap. Insertion (offer) and removal (poll) take O(log n), while peek() is O(1).',
    [
      'Default is a Min-Heap (smallest element polled first).',
      'Pass Comparator.reverseOrder() for a Max-Heap.',
      'Iterating with for-each does NOT guarantee sorted order—only poll() does.',
    ],
    `import java.util.*;

public class PriorityQueueDemo {
    public static void main(String[] args) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.addAll(List.of(30, 5, 20, 10));
        while (!pq.isEmpty()) {
            System.out.print(pq.poll() + " ");
        }
    }
}`,
    '5 10 20 30',
  ],
  [
    '15. Deque',
    'Deque (Double-Ended Queue)',
    'Deque<E> (pronounced "deck") supports inserting, inspecting, and removing elements at BOTH the front and back ends using ArrayDeque.',
    [
      'Functions as both a FIFO Queue (offerLast/pollFirst) and LIFO Stack (push/pop).',
      'ArrayDeque is faster than Stack and LinkedList and disallows null.',
      'O(1) amortized operations at both ends.',
    ],
    `import java.util.ArrayDeque;
import java.util.Deque;

public class DequeDemo {
    public static void main(String[] args) {
        Deque<String> dq = new ArrayDeque<>();
        dq.addFirst("Front");
        dq.addLast("Back");
        System.out.println("Deque: " + dq + " | PollLast: " + dq.pollLast());
    }
}`,
    'Deque: [Front, Back] | PollLast: Back',
  ],
  [
    '16. Map Interface',
    'Map Interface',
    'Map<K, V> stores unique keys mapped to values. It supports O(1) or O(log n) lookup by key and provides rich Java 8 helpers like getOrDefault(), putIfAbsent(), merge(), and computeIfAbsent().',
    [
      'Keys are unique; putting an existing key overwrites its previous value.',
      'Iterate entries cleanly via for (var e : map.entrySet()).',
      'Map.of(...) creates immutable maps up to 10 entries; Map.ofEntries() for more.',
    ],
    `import java.util.*;

public class MapInterfaceDemo {
    public static void main(String[] args) {
        Map<String, Double> prices = new HashMap<>();
        prices.put("Bun", 20.0);
        prices.merge("Bun", 5.0, Double::sum);
        System.out.println("Updated Bun price: Rs." + prices.getOrDefault("Bun", 0.0));
    }
}`,
    'Updated Bun price: Rs.25.0',
  ],
  [
    '17. HashMap',
    'HashMap',
    'HashMap stores key-value pairs in an array of hash buckets. When collisions occur, buckets form a linked list—and since Java 8, convert into a Red-Black Tree once a bucket exceeds 8 nodes (TREEIFY_THRESHOLD) for O(log n) worst-case lookup.',
    [
      'Average O(1) get() and put(); default load factor = 0.75, initial capacity = 16.',
      'Allows one null key and multiple null values.',
      'Not thread-safe; concurrent writes can corrupt state—use ConcurrentHashMap.',
    ],
    `import java.util.HashMap;

public class HashMapDemo {
    public static void main(String[] args) {
        HashMap<Integer, String> outlets = new HashMap<>();
        outlets.put(7, "CK Bangalore");
        outlets.put(8, "E-City");
        outlets.forEach((id, name) -> System.out.println(id + " -> " + name));
    }
}`,
    '7 -> CK Bangalore\n8 -> E-City',
  ],
  [
    '18. LinkedHashMap',
    'LinkedHashMap',
    'LinkedHashMap extends HashMap by maintaining a doubly-linked list across all entries, preserving insertion order—or access order (accessOrder = true) to build an LRU Cache.',
    [
      'O(1) lookup with predictable iteration order.',
      'Override removeEldestEntry() to evict the least-recently-used entry automatically.',
      'Slightly more memory overhead than HashMap.',
    ],
    `import java.util.*;

public class LinkedHashMapDemo {
    public static void main(String[] args) {
        Map<String, Integer> steps = new LinkedHashMap<>();
        steps.put("Extract", 1);
        steps.put("Validate", 2);
        steps.put("Save", 3);
        System.out.println("Order preserved: " + steps.keySet());
    }
}`,
    'Order preserved: [Extract, Validate, Save]',
  ],
  [
    '19. TreeMap',
    'TreeMap',
    'TreeMap implements NavigableMap using a Red-Black Tree, keeping all entries sorted by key in O(log n) time and supporting range queries like floorKey(), ceilingKey(), and subMap().',
    [
      'Does NOT allow null keys (values can be null).',
      'Keys must implement Comparable or you must pass a Comparator.',
      'Ideal when you need sorted keys or nearest-key range lookups.',
    ],
    `import java.util.TreeMap;

public class TreeMapDemo {
    public static void main(String[] args) {
        TreeMap<Integer, String> tiers = new TreeMap<>();
        tiers.put(500, "Silver");
        tiers.put(100, "Bronze");
        tiers.put(1000, "Gold");
        System.out.println("Sorted: " + tiers);
        System.out.println("Floor(650): " + tiers.floorEntry(650).getValue());
    }
}`,
    'Sorted: {100=Bronze, 500=Silver, 1000=Gold}\nFloor(650): Silver',
  ],
  [
    '20. Hashtable',
    'Hashtable (Legacy)',
    'Hashtable is a legacy Java 1.0 synchronized Map that locks the entire table on every operation and forbids null keys and null values. In modern Java, always use ConcurrentHashMap instead.',
    [
      'Whole-table synchronization creates severe contention under multiple threads.',
      'Throws NullPointerException on null key or null value.',
      'ConcurrentHashMap offers superior scalability.',
    ],
    `import java.util.concurrent.ConcurrentHashMap;

public class HashtableReplacement {
    public static void main(String[] args) {
        // Prefer ConcurrentHashMap over legacy Hashtable
        var map = new ConcurrentHashMap<String, Integer>();
        map.put("ActiveSessions", 12);
        System.out.println(map);
    }
}`,
    '{ActiveSessions=12}',
  ],
  [
    '21. Iterator',
    'Iterator',
    'Iterator<E> provides a uniform way to traverse any Collection forward and safely remove elements during iteration using iterator.remove(), avoiding ConcurrentModificationException.',
    [
      'Methods: hasNext(), next(), remove(), forEachRemaining().',
      'Calling list.remove(item) inside a for-each loop throws ConcurrentModificationException.',
      'Unidirectional (forward only).',
    ],
    `import java.util.*;

public class IteratorDemo {
    public static void main(String[] args) {
        List<Integer> list = new ArrayList<>(List.of(10, 0, 25, 0, 30));
        Iterator<Integer> it = list.iterator();
        while (it.hasNext()) {
            if (it.next() == 0) it.remove();
        }
        System.out.println("Cleaned: " + list);
    }
}`,
    'Cleaned: [10, 25, 30]',
  ],
  [
    '22. ListIterator',
    'ListIterator',
    'ListIterator<E> extends Iterator specifically for List implementations, enabling bidirectional traversal (next/previous), index inspection, element replacement (set), and insertion (add).',
    [
      'Obtain via list.listIterator() or list.listIterator(startIndex).',
      'Supports hasPrevious(), previous(), nextIndex(), previousIndex().',
      'Only available for List, not Set or Queue.',
    ],
    `import java.util.*;

public class ListIteratorDemo {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>(List.of("A", "B", "C"));
        ListIterator<String> it = list.listIterator(list.size());
        while (it.hasPrevious()) {
            System.out.print(it.previous() + " ");
        }
    }
}`,
    'C B A',
  ],
  [
    '23. Comparable',
    'Comparable Interface',
    'java.lang.Comparable<T> defines a class\'s single natural sort order by implementing int compareTo(T other), returning negative (less), 0 (equal), or positive (greater).',
    [
      'Used automatically by Collections.sort(list), Arrays.sort(arr), and TreeSet/TreeMap.',
      'Keep compareTo() consistent with equals() whenever possible.',
      'Lives inside the domain class itself.',
    ],
    `import java.util.*;

public class ComparableDemo {
    record Invoice(int id, double amount) implements Comparable<Invoice> {
        @Override public int compareTo(Invoice o) {
            return Integer.compare(this.id, o.id);
        }
    }

    public static void main(String[] args) {
        var list = new ArrayList<>(List.of(new Invoice(30, 100), new Invoice(10, 500)));
        Collections.sort(list);
        System.out.println(list);
    }
}`,
    '[Invoice[id=10, amount=500.0], Invoice[id=30, amount=100.0]]',
  ],
  [
    '24. Comparator',
    'Comparator Interface',
    'java.util.Comparator<T> defines external, custom sorting strategies without modifying the target class—allowing multiple sort orders (by amount, by date, by name).',
    [
      'Build cleanly with Comparator.comparing(...).reversed().thenComparing(...).',
      'Pass to list.sort(comparator) or stream.sorted(comparator).',
      'Functional interface in Java 8+.',
    ],
    `import java.util.*;

public class ComparatorDemo {
    record Item(String name, double price) {}

    public static void main(String[] args) {
        var items = new ArrayList<>(List.of(new Item("Bun", 20), new Item("Cheese", 80), new Item("Milk", 60)));
        items.sort(Comparator.comparingDouble(Item::price).reversed());
        System.out.println(items);
    }
}`,
    '[Item[name=Cheese, price=80.0], Item[name=Milk, price=60.0], Item[name=Bun, price=20.0]]',
  ],
  [
    '25. Fail-Fast and Fail-Safe Iterators',
    'Fail-Fast vs Fail-Safe Iterators',
    'Fail-fast iterators (ArrayList, HashMap) track an internal modCount and immediately throw ConcurrentModificationException if the collection is modified outside the iterator. Fail-safe iterators (CopyOnWriteArrayList, ConcurrentHashMap) iterate over a snapshot or weakly consistent view and never throw.',
    [
      'Fail-fast detects bugs early in single-threaded code.',
      'Fail-safe (CopyOnWriteArrayList) copies the array on writes—best when reads >> writes.',
      'ConcurrentHashMap iterators are weakly consistent (may reflect concurrent updates without throwing).',
    ],
    `import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public class FailSafeDemo {
    public static void main(String[] args) {
        var list = new CopyOnWriteArrayList<>(List.of("A", "B"));
        for (String item : list) {
            if ("A".equals(item)) list.add("C"); // Safe! Iterates snapshot [A, B]
        }
        System.out.println("Final list: " + list);
    }
}`,
    'Final list: [A, B, C]',
  ],
]

const L6: TopicTuple[] = [
  [
    '1. Introduction to Generics',
    'Introduction to Generics',
    'Generics allow classes, interfaces, and methods to operate on parameterized types (<T>). Introduced in Java 5, generics move type checks from runtime (ClassCastException) to compile time and eliminate manual casting.',
    [
      'Stronger compile-time type safety.',
      'Eliminates explicit (String) casts when reading from collections.',
      'Supports only reference types (use Integer, not int).',
    ],
    `import java.util.*;

public class GenericsIntro {
    public static void main(String[] args) {
        List<String> vouchers = new ArrayList<>();
        vouchers.add("INV-101");
        String first = vouchers.get(0); // No cast needed
        System.out.println(first);
    }
}`,
    'INV-101',
  ],
  [
    '2. Generic Classes',
    'Generic Classes',
    'A generic class declares one or more type parameters in angle brackets after its name (e.g., ApiResponse<T>). Callers specify the concrete type when instantiating, using the diamond operator <> for inference.',
    [
      'Standard naming: T (Type), E (Element), K (Key), V (Value), R (Return).',
      'Great for wrappers like ApiResponse<T>, PageResult<T>, Pair<K, V>.',
      'Cannot instantiate new T() directly due to type erasure.',
    ],
    `public class ApiResponse<T> {
    private final boolean success;
    private final T data;

    public ApiResponse(boolean success, T data) {
        this.success = success;
        this.data = data;
    }

    public static void main(String[] args) {
        ApiResponse<String> res = new ApiResponse<>(true, "Invoice #28 Saved");
        System.out.println("success=" + res.success + ", data=" + res.data);
    }
}`,
    'success=true, data=Invoice #28 Saved',
  ],
  [
    '3. Generic Methods',
    'Generic Methods',
    'A generic method declares its own type parameter list (<T>) right before the return type. It can live inside either a regular class or a generic class, and the compiler infers T from the passed arguments.',
    [
      'Syntax: public static <T> T firstOrNull(List<T> list).',
      'Independent of class-level type parameters.',
      'Widely used in utility/helper methods.',
    ],
    `import java.util.List;

public class GenericMethodDemo {
    public static <T> T getLast(List<T> list) {
        if (list == null || list.isEmpty()) return null;
        return list.get(list.size() - 1);
    }

    public static void main(String[] args) {
        System.out.println(getLast(List.of("Java", "Spring", "Docker")));
        System.out.println(getLast(List.of(10, 20, 30)));
    }
}`,
    'Docker\n30',
  ],
  [
    '4. Generic Interfaces',
    'Generic Interfaces',
    'A generic interface defines a contract parameterized by one or more types, such as Comparable<T> or Repository<T, ID>. Implementing classes can either bind concrete types or remain generic.',
    [
      'Core pattern behind Spring Data JpaRepository<Entity, ID>.',
      'Enforces type-safe CRUD contracts across all entities.',
      'Supports multiple type parameters.',
    ],
    `interface Repository<T, ID> {
    T findById(ID id);
}

public class VendorRepo implements Repository<String, Integer> {
    @Override
    public String findById(Integer id) {
        return "Vendor#" + id;
    }

    public static void main(String[] args) {
        System.out.println(new VendorRepo().findById(1));
    }
}`,
    'Vendor#1',
  ],
  [
    '5. Bounded Types',
    'Bounded Type Parameters',
    'Bounded types (<T extends SuperType>) restrict the allowed type arguments to SuperType or its subclasses/implementations, letting your generic code call SuperType methods.',
    [
      'Uses extends for both classes and interfaces.',
      'Multiple bounds: <T extends Number & Comparable<T>> (class must come first).',
      'Prevents incompatible types at compile time.',
    ],
    `public class BoundedTypeDemo {
    static <T extends Number> double doubleValue(T num) {
        return num.doubleValue() * 2;
    }

    public static void main(String[] args) {
        System.out.println(doubleValue(15));
        System.out.println(doubleValue(12.5));
    }
}`,
    '30.0\n25.0',
  ],
  [
    '6. Wildcards',
    'Wildcards (?)',
    'The unbounded wildcard <?> represents an unknown type. List<?> can accept List<Integer>, List<String>, etc., when you only need Object methods or size/clear operations.',
    [
      'List<Object> is NOT a supertype of List<String>, whereas List<?> IS!',
      'You cannot add elements (other than null) to a List<?> because the element type is unknown.',
      'Ideal for read-only utility methods.',
    ],
    `import java.util.List;

public class WildcardDemo {
    static void printAll(List<?> items) {
        for (Object item : items) {
            System.out.print(item + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        printAll(List.of("INV-1", "INV-2"));
        printAll(List.of(100, 200));
    }
}`,
    'INV-1 INV-2 \n100 200',
  ],
  [
    '7. Upper Bounded Wildcards',
    'Upper Bounded Wildcards (? extends T)',
    '<? extends T> matches T or any subtype of T. Following the PECS rule (Producer Extends, Consumer Super), use ? extends T when a collection PRODUCES T values for you to read.',
    [
      'Safe to read elements as T.',
      'Cannot add new T elements into List<? extends T> (could be a List<Double> when adding Integer).',
      'Example: sumNumbers(List<? extends Number>).',
    ],
    `import java.util.List;

public class UpperBoundDemo {
    static double sum(List<? extends Number> nums) {
        double total = 0;
        for (Number n : nums) total += n.doubleValue();
        return total;
    }

    public static void main(String[] args) {
        System.out.println("Ints   : " + sum(List.of(10, 20, 30)));
        System.out.println("Doubles: " + sum(List.of(1.5, 2.5)));
    }
}`,
    'Ints   : 60.0\nDoubles: 4.0',
  ],
  [
    '8. Lower Bounded Wildcards',
    'Lower Bounded Wildcards (? super T)',
    '<? super T> matches T or any supertype of T. Following PECS (Producer Extends, Consumer Super), use ? super T when a collection CONSUMES T values that you write/add into it.',
    [
      'Safe to add T (or subtypes of T) into List<? super T>.',
      'Reading from List<? super T> only guarantees Object.',
      'Used by Collections.copy(dest, src) and List.forEach(Consumer<? super T>).',
    ],
    `import java.util.*;

public class LowerBoundDemo {
    static void addDefaultIds(List<? super Integer> target) {
        target.add(101);
        target.add(102);
    }

    public static void main(String[] args) {
        List<Number> numbers = new ArrayList<>();
        addDefaultIds(numbers);
        System.out.println("Added to List<Number>: " + numbers);
    }
}`,
    'Added to List<Number>: [101, 102]',
  ],
  [
    '9. Type Erasure',
    'Type Erasure',
    'Java generics exist only at compile time. During compilation, javac verifies all generic types, inserts necessary casts, and erases type parameters to Object (or their upper bound) in the generated .class bytecode.',
    [
      'Ensures binary compatibility with pre-Java 5 libraries.',
      'At runtime, List<String> and List<Integer> have the exact same Class object (ArrayList.class).',
      'Because of erasure, you cannot write new T(), new T[], or obj instanceof List<String>.',
    ],
    `import java.util.*;

public class TypeErasureDemo {
    public static void main(String[] args) {
        List<String> strings = new ArrayList<>();
        List<Integer> ints = new ArrayList<>();
        System.out.println("Same runtime class? " + (strings.getClass() == ints.getClass()));
    }
}`,
    'Same runtime class? true',
  ],
]

const L7: TopicTuple[] = [
  [
    '1. Process vs Thread',
    'Process vs Thread',
    'A Process is an independent running program with its own isolated memory space (OS resources, JVM instance). A Thread is a lightweight execution unit inside a process; multiple threads share the same Heap and Method Area while keeping private Stacks and PC registers.',
    [
      'Creating/switching threads is much cheaper than processes.',
      'Inter-thread communication is fast via shared Heap (requires synchronization).',
      'A crash in one process doesn\'t crash another; an uncaught Error can affect threads in the same JVM.',
    ],
    `public class ProcessThreadDemo {
    public static void main(String[] args) {
        long pid = ProcessHandle.current().pid();
        String threadName = Thread.currentThread().getName();
        System.out.println("PID=" + pid + ", Thread=" + threadName);
    }
}`,
    'PID=14280, Thread=main',
  ],
  [
    '2. Thread Life Cycle',
    'Thread Life Cycle',
    'A Java thread transitions through 6 states defined in Thread.State: NEW (created, not started), RUNNABLE (running or ready for CPU), BLOCKED (waiting to acquire a monitor lock), WAITING (indefinite wait/join), TIMED_WAITING (sleep/timed wait), and TERMINATED (completed).',
    [
      'new Thread() -> NEW; start() -> RUNNABLE.',
      'Entering synchronized held by another thread -> BLOCKED.',
      'Inspect anytime with thread.getState().',
    ],
    `public class ThreadLifecycleDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {});
        System.out.println("Before start: " + t.getState());
        t.start();
        t.join();
        System.out.println("After join  : " + t.getState());
    }
}`,
    'Before start: NEW\nAfter join  : TERMINATED',
  ],
  [
    '3. Creating Threads',
    'Creating Threads',
    'Threads can be created by: (1) implementing Runnable (or lambda) and passing to new Thread(runnable), (2) extending Thread, or (3) submitting tasks to an ExecutorService (recommended in production).',
    [
      'Always call t.start(), NEVER t.run() directly (run() executes synchronously on caller thread).',
      'Prefer Runnable/Callable + ExecutorService over extending Thread.',
      'Java 21 adds Thread.ofVirtual().start(...).',
    ],
    `public class CreateThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> System.out.println("Running on: " + Thread.currentThread().getName()), "OcrWorker");
        worker.start();
        worker.join();
    }
}`,
    'Running on: OcrWorker',
  ],
  [
    '4. Thread Class',
    'Thread Class',
    'java.lang.Thread represents a thread of execution and provides lifecycle and control methods: start(), join(), sleep(), interrupt(), setName(), setDaemon(), and currentThread().',
    [
      'Daemon threads (setDaemon(true)) run in background and do not block JVM shutdown.',
      'A Thread cannot be started twice (throws IllegalThreadStateException).',
      'Thread.currentThread() returns the currently executing Thread.',
    ],
    `public class ThreadClassDemo {
    public static void main(String[] args) {
        Thread t = Thread.currentThread();
        t.setName("PortalMain");
        System.out.println("Name=" + t.getName() + ", Daemon=" + t.isDaemon());
    }
}`,
    'Name=PortalMain, Daemon=false',
  ],
  [
    '5. Runnable Interface',
    'Runnable Interface',
    'java.lang.Runnable is a @FunctionalInterface with a single void run() method. It decouples the task logic from the thread mechanism so your class can still extend another class and be reused in thread pools.',
    [
      'Easily written as a lambda: () -> doWork().',
      'Cannot return a value or throw checked exceptions (use Callable<V> for that).',
      'Standard task interface for Thread and Executor.',
    ],
    `public class RunnableDemo {
    public static void main(String[] args) throws InterruptedException {
        Runnable syncTask = () -> System.out.println("Syncing ERP payments...");
        Thread t = new Thread(syncTask);
        t.start();
        t.join();
    }
}`,
    'Syncing ERP payments...',
  ],
  [
    '6. Thread Methods',
    'Essential Thread Methods',
    'Core Thread methods control identity, lifecycle, and cooperative cancellation: start(), isAlive(), join(), sleep(), interrupt(), and isInterrupted().',
    [
      'interrupt() sets the thread\'s interrupt flag and wakes it if sleeping/waiting (throws InterruptedException).',
      'isAlive() returns true between start() and termination.',
      'Never use deprecated stop() or suspend()—they corrupt shared state.',
    ],
    `public class ThreadMethodsDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            while (!Thread.currentThread().isInterrupted()) {
                break;
            }
            System.out.println("Worker exiting cleanly");
        });
        t.start();
        t.join();
        System.out.println("isAlive: " + t.isAlive());
    }
}`,
    'Worker exiting cleanly\nisAlive: false',
  ],
  [
    '7. sleep()',
    'Thread.sleep()',
    'Thread.sleep(millis) pauses the currently executing thread for at least the given duration, moving it to TIMED_WAITING without releasing any synchronized monitor locks it currently holds.',
    [
      'Throws checked InterruptedException if another thread interrupts it.',
      'Does NOT release locks (unlike wait()).',
      'Java 19+ also supports Duration: Thread.sleep(Duration.ofMillis(50)).',
    ],
    `public class SleepDemo {
    public static void main(String[] args) throws InterruptedException {
        long start = System.currentTimeMillis();
        Thread.sleep(50);
        long elapsed = System.currentTimeMillis() - start;
        System.out.println("Slept >= 50ms: " + (elapsed >= 45));
    }
}`,
    'Slept >= 50ms: true',
  ],
  [
    '8. join()',
    'Thread.join()',
    'Calling worker.join() makes the current thread pause and wait until worker finishes execution (or until an optional timeout expires).',
    [
      'Guarantees happens-before memory visibility: all writes by worker before finishing are visible after join().',
      'Supports join(millis) to avoid waiting forever.',
      'Essential for coordinating parallel worker threads.',
    ],
    `public class JoinDemo {
    static int result = 0;

    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> result = 42);
        worker.start();
        worker.join(); // Wait until worker finishes
        System.out.println("Result after join: " + result);
    }
}`,
    'Result after join: 42',
  ],
  [
    '9. yield()',
    'Thread.yield()',
    'Thread.yield() is a static hint to the OS thread scheduler indicating that the current thread is willing to pause its CPU slice so other runnable threads of the same priority can execute.',
    [
      'Strictly advisory—the scheduler is free to ignore it.',
      'Does not release any held locks.',
      'Almost never needed in modern production apps.',
    ],
    `public class YieldDemo {
    public static void main(String[] args) {
        System.out.println("Before yield");
        Thread.yield();
        System.out.println("After yield");
    }
}`,
    'Before yield\nAfter yield',
  ],
  [
    '10. Thread Priority',
    'Thread Priority',
    'Every thread has a priority integer between Thread.MIN_PRIORITY (1) and Thread.MAX_PRIORITY (10), with default NORM_PRIORITY (5).',
    [
      'OS schedulers map Java priorities differently (or ignore them).',
      'Never depend on thread priority for program correctness.',
      'Starvation can happen if high-priority threads hog CPU.',
    ],
    `public class PriorityDemo {
    public static void main(String[] args) {
        Thread t = new Thread(() -> System.out.println("Priority: " + Thread.currentThread().getPriority()));
        t.setPriority(Thread.MAX_PRIORITY);
        t.start();
    }
}`,
    'Priority: 10',
  ],
  [
    '11. Synchronization',
    'Synchronization',
    'Synchronization ensures mutually exclusive access to shared mutable state so only one thread executes a critical section at a time, preventing data corruption and establishing happens-before memory visibility.',
    [
      'Every Java object has an intrinsic monitor lock.',
      'Also guarantees main-memory visibility when exiting/entering the lock.',
      'Keep critical sections short to avoid thread contention.',
    ],
    `public class SyncCounter {
    private int count = 0;

    public synchronized void increment() { count++; }
    public synchronized int get() { return count; }

    public static void main(String[] args) throws InterruptedException {
        SyncCounter c = new SyncCounter();
        Thread t1 = new Thread(() -> { for (int i = 0; i < 1000; i++) c.increment(); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < 1000; i++) c.increment(); });
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println("Final count: " + c.get());
    }
}`,
    'Final count: 2000',
  ],
  [
    '12. Synchronized Methods',
    'Synchronized Methods',
    'Marking an instance method synchronized locks on this (the object instance). Marking a static method synchronized locks on the Class<?> object (MyClass.class).',
    [
      'Simple and clean for small thread-safe classes.',
      'Locks the entire method execution duration.',
      'Two threads can still call static synchronized and instance synchronized concurrently (different locks!).',
    ],
    `public class SyncMethodDemo {
    private double balance = 1000;

    public synchronized boolean withdraw(double amt) {
        if (amt > balance) return false;
        balance -= amt;
        return true;
    }

    public static void main(String[] args) {
        var acct = new SyncMethodDemo();
        System.out.println("Withdraw 400: " + acct.withdraw(400) + ", Left: " + acct.balance);
    }
}`,
    'Withdraw 400: true, Left: 600.0',
  ],
  [
    '13. Synchronized Blocks',
    'Synchronized Blocks',
    'A synchronized(lockObject) { ... } block restricts locking to only the lines that touch shared state, reducing contention and letting you use a private final lock object so external code cannot accidentally lock on your instance.',
    [
      'Prefer synchronized(privateLock) over synchronized(this) in public APIs.',
      'Never lock on String literals, Boolean, or boxed Integers (they are pooled/shared!).',
      'Allows non-critical work (validation, formatting) to run outside the lock.',
    ],
    `public class SyncBlockDemo {
    private final Object lock = new Object();
    private int total = 0;

    void add(int val) {
        int validated = Math.max(0, val); // outside lock
        synchronized (lock) {
            total += validated;           // inside lock
        }
    }

    public static void main(String[] args) {
        SyncBlockDemo d = new SyncBlockDemo();
        d.add(50);
        System.out.println("Total: " + d.total);
    }
}`,
    'Total: 50',
  ],
  [
    '14. Deadlock',
    'Deadlock & Prevention',
    'Deadlock occurs when two or more threads block forever, each holding a lock the other needs in a circular chain (e.g. T1 holds A waiting for B; T2 holds B waiting for A).',
    [
      'Prevention 1: Always acquire multiple locks in a strict consistent global order (e.g. lowest ID first).',
      'Prevention 2: Use ReentrantLock.tryLock(timeout) so threads back off instead of hanging forever.',
      'Diagnose deadlocks using jstack <pid>.',
    ],
    `public class DeadlockFreeTransfer {
    static class Account { final int id; double bal; Account(int id, double b) { this.id = id; bal = b; } }

    static void transfer(Account from, Account to, double amt) {
        Account first = from.id < to.id ? from : to;
        Account second = from.id < to.id ? to : from;
        synchronized (first) {
            synchronized (second) {
                from.bal -= amt;
                to.bal += amt;
            }
        }
    }

    public static void main(String[] args) {
        Account a = new Account(1, 500), b = new Account(2, 200);
        transfer(a, b, 100);
        System.out.println("A=" + a.bal + ", B=" + b.bal);
    }
}`,
    'A=400.0, B=300.0',
  ],
  [
    '15. Race Conditions',
    'Race Conditions',
    'A race condition happens when two or more threads access shared mutable data concurrently and the final outcome depends on the unpredictable order of thread scheduling (classic example: check-then-act or count++).',
    [
      'count++ is NOT atomic: it is 3 steps (read -> add 1 -> write).',
      'Fix with synchronized, ReentrantLock, AtomicInteger, or immutable objects.',
      'Volatile alone does NOT fix compound read-modify-write race conditions.',
    ],
    `import java.util.concurrent.atomic.AtomicInteger;

public class RaceConditionFixed {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger safeCount = new AtomicInteger(0);
        Thread t1 = new Thread(() -> { for (int i = 0; i < 1000; i++) safeCount.incrementAndGet(); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < 1000; i++) safeCount.incrementAndGet(); });
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println("Safe count: " + safeCount.get());
    }
}`,
    'Safe count: 2000',
  ],
  [
    '16. Inter-Thread Communication',
    'Inter-Thread Communication',
    'Threads coordinate Producer-Consumer workflows using wait(), notify(), and notifyAll() on a shared monitor lock—or cleanly using high-level BlockingQueue implementations like ArrayBlockingQueue.',
    [
      'BlockingQueue handles all locking and waiting internally (put() blocks when full, take() blocks when empty).',
      'When using wait()/notify(), always check the condition in a while loop.',
      'Decouples producers from consumers.',
    ],
    `import java.util.concurrent.*;

public class BlockingQueueDemo {
    public static void main(String[] args) throws Exception {
        BlockingQueue<String> queue = new ArrayBlockingQueue<>(5);
        Thread producer = new Thread(() -> {
            try { queue.put("Invoice#28"); } catch (InterruptedException ignored) {}
        });
        producer.start();
        System.out.println("Consumed: " + queue.take());
    }
}`,
    'Consumed: Invoice#28',
  ],
  [
    '17. wait()',
    'wait() Method',
    'lock.wait() causes the current thread to release the monitor lock on lock and enter WAITING (or TIMED_WAITING) until another thread invokes notify() or notifyAll() on the same lock object.',
    [
      'MUST be called inside synchronized(lock); otherwise throws IllegalMonitorStateException.',
      'Always wrap wait() in while (!condition) to guard against spurious wakeups.',
      'wait() belongs to java.lang.Object, NOT Thread.',
    ],
    `public class WaitNotifyDemo {
    static final Object lock = new Object();
    static boolean ready = false;

    public static void main(String[] args) throws InterruptedException {
        Thread consumer = new Thread(() -> {
            synchronized (lock) {
                while (!ready) {
                    try { lock.wait(); } catch (InterruptedException ignored) {}
                }
                System.out.println("Consumer woke up and processed!");
            }
        });
        consumer.start();
        Thread.sleep(30);
        synchronized (lock) {
            ready = true;
            lock.notifyAll();
        }
        consumer.join();
    }
}`,
    'Consumer woke up and processed!',
  ],
  [
    '18. notify()',
    'notify() Method',
    'lock.notify() wakes up one single arbitrary thread waiting on lock\'s monitor. The woken thread cannot proceed until the notifying thread exits its synchronized block and releases the lock.',
    [
      'Must be called inside synchronized(lock).',
      'Only safe when all waiting threads are identical and any one can proceed.',
      'Prefer notifyAll() if multiple waiters wait on different conditions.',
    ],
    `public class NotifyDemo {
    public static void main(String[] args) {
        final Object monitor = new Object();
        synchronized (monitor) {
            monitor.notify(); // Wakes up 1 waiter if present
            System.out.println("notify() called safely inside synchronized block");
        }
    }
}`,
    'notify() called safely inside synchronized block',
  ],
  [
    '19. notifyAll()',
    'notifyAll() Method',
    'lock.notifyAll() wakes up ALL threads currently waiting on lock\'s monitor. Each thread then competes to re-acquire the lock and re-evaluates its while condition.',
    [
      'Prevents missed-signal deadlocks when multiple condition predicates share one monitor.',
      'Must be called inside synchronized(lock).',
      'Standard safe default over notify().',
    ],
    `public class NotifyAllDemo {
    public static void main(String[] args) {
        final Object monitor = new Object();
        synchronized (monitor) {
            monitor.notifyAll();
            System.out.println("All waiting threads notified");
        }
    }
}`,
    'All waiting threads notified',
  ],
  [
    '20. Executor Framework',
    'Executor Framework',
    'java.util.concurrent.ExecutorService separates task submission (submit/execute) from thread creation, pooling, and shutdown lifecycle.',
    [
      'Reuses threads instead of spawning expensive OS threads per request.',
      'In Java 19+, ExecutorService implements AutoCloseable for try-with-resources.',
      'Always shut down pools cleanly (shutdown() / awaitTermination()).',
    ],
    `import java.util.concurrent.*;

public class ExecutorDemo {
    public static void main(String[] args) {
        try (ExecutorService executor = Executors.newSingleThreadExecutor()) {
            executor.submit(() -> System.out.println("Executed by pool: " + Thread.currentThread().getName()));
        }
    }
}`,
    'Executed by pool: pool-1-thread-1',
  ],
  [
    '21. Thread Pool',
    'Thread Pool',
    'A Thread Pool maintains a bounded set of reusable worker threads pulling tasks from a work queue. ThreadPoolExecutor lets you configure corePoolSize, maxPoolSize, keepAliveTime, workQueue capacity, and RejectedExecutionHandler.',
    [
      'FixedThreadPool: fixed N threads + unbounded queue.',
      'Bounded queue + CallerRunsPolicy prevents OutOfMemoryError under traffic spikes.',
      'Size CPU-bound pools near CPU core count; I/O-bound pools higher (or use Virtual Threads).',
    ],
    `import java.util.concurrent.*;

public class ThreadPoolDemo {
    public static void main(String[] args) {
        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            for (int i = 1; i <= 3; i++) {
                int taskId = i;
                pool.submit(() -> System.out.println("Task " + taskId + " on " + Thread.currentThread().getName()));
            }
        }
    }
}`,
    'Task 1 on pool-1-thread-1\nTask 2 on pool-1-thread-2\nTask 3 on pool-1-thread-1',
  ],
  [
    '22. Callable and Future',
    'Callable and Future',
    'Callable<V> is like Runnable except its V call() throws Exception method returns a computed result and can throw checked exceptions. Submitting it to ExecutorService returns a Future<V> representing the pending result.',
    [
      'future.get() blocks until computation completes (or throws ExecutionException).',
      'Always prefer future.get(timeout, TimeUnit) in production.',
      'future.cancel(true) attempts to interrupt a running task.',
    ],
    `import java.util.concurrent.*;

public class CallableFutureDemo {
    public static void main(String[] args) throws Exception {
        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            Callable<Double> calcTax = () -> 1000.0 * 0.18;
            Future<Double> future = pool.submit(calcTax);
            System.out.println("Computed Tax: Rs." + future.get(2, TimeUnit.SECONDS));
        }
    }
}`,
    'Computed Tax: Rs.180.0',
  ],
  [
    '23. CompletableFuture',
    'CompletableFuture',
    'CompletableFuture<T> provides non-blocking asynchronous composition: run tasks with supplyAsync(), transform results with thenApply(), chain dependent async calls with thenCompose(), combine two results with thenCombine(), and recover from errors with exceptionally().',
    [
      'Defaults to ForkJoinPool.commonPool() unless a custom Executor is passed.',
      'allOf(f1, f2).join() runs independent API/DB calls in parallel.',
      'Avoids blocking threads prematurely with Future.get().',
    ],
    `import java.util.concurrent.CompletableFuture;

public class CompletableFutureDemo {
    public static void main(String[] args) {
        String output = CompletableFuture.supplyAsync(() -> 500.0)
            .thenApply(amt -> amt * 1.18)
            .thenApply(total -> "Grand Total: Rs." + total)
            .exceptionally(ex -> "Error: " + ex.getMessage())
            .join();
        System.out.println(output);
    }
}`,
    'Grand Total: Rs.590.0',
  ],
  [
    '24. Locks',
    'Explicit Locks (ReentrantLock & ReadWriteLock)',
    'java.util.concurrent.locks.Lock provides advanced locking beyond synchronized: non-blocking tryLock(timeout), interruptible lockInterruptibly(), fairness ordering, and ReadWriteLock allowing multiple simultaneous readers.',
    [
      'CRITICAL: Always call lock.unlock() inside a finally block!',
      'tryLock(timeout) prevents deadlocks cleanly.',
      'ReentrantReadWriteLock boosts throughput for read-heavy caches.',
    ],
    `import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.ReentrantLock;

public class ReentrantLockDemo {
    private static final ReentrantLock lock = new ReentrantLock();

    public static void main(String[] args) throws InterruptedException {
        if (lock.tryLock(1, TimeUnit.SECONDS)) {
            try {
                System.out.println("Lock acquired safely, holdCount=" + lock.getHoldCount());
            } finally {
                lock.unlock();
            }
        }
    }
}`,
    'Lock acquired safely, holdCount=1',
  ],
  [
    '25. Atomic Variables',
    'Atomic Variables',
    'Atomic classes (AtomicInteger, AtomicLong, AtomicBoolean, AtomicReference) perform lock-free, thread-safe single-variable updates using hardware Compare-And-Swap (CAS) CPU instructions.',
    [
      'No blocking or deadlock risk.',
      'LongAdder outperforms AtomicLong under extreme write contention.',
      'compareAndSet(expected, update) enables optimistic lock-free algorithms.',
    ],
    `import java.util.concurrent.atomic.AtomicInteger;

public class AtomicDemo {
    public static void main(String[] args) {
        AtomicInteger seq = new AtomicInteger(100);
        int next = seq.incrementAndGet();
        boolean swapped = seq.compareAndSet(101, 200);
        System.out.println("next=" + next + ", swapped=" + swapped + ", current=" + seq.get());
    }
}`,
    'next=101, swapped=true, current=200',
  ],
  [
    '26. Concurrent Collections',
    'Concurrent Collections',
    'java.util.concurrent provides thread-safe collections designed for parallel access: ConcurrentHashMap (bucket-level CAS + locking), CopyOnWriteArrayList (snapshot reads), and ConcurrentLinkedQueue (lock-free FIFO).',
    [
      'ConcurrentHashMap disallows null keys and null values.',
      'Use map.computeIfAbsent() or map.merge() for atomic compound updates.',
      'Much higher scalability than Collections.synchronizedMap().',
    ],
    `import java.util.concurrent.ConcurrentHashMap;

public class ConcurrentMapDemo {
    public static void main(String[] args) {
        var counts = new ConcurrentHashMap<String, Integer>();
        counts.merge("API_HITS", 1, Integer::sum);
        counts.merge("API_HITS", 1, Integer::sum);
        System.out.println("Counts: " + counts);
    }
}`,
    'Counts: {API_HITS=2}',
  ],
]

const L8: TopicTuple[] = [
  [
    '1. Lambda Expressions',
    'Lambda Expressions',
    'Lambda expressions ((params) -> body) let you pass behavior as a concise anonymous function wherever a Functional Interface is expected.',
    [
      'Parameter types are usually inferred by the compiler.',
      'Can capture local variables only if they are effectively final.',
      'Compiled via invokedynamic (more efficient than anonymous inner classes).',
    ],
    `import java.util.*;

public class LambdaDemo {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>(List.of("Spring", "Java", "SQL"));
        names.sort((a, b) -> Integer.compare(a.length(), b.length()));
        System.out.println("By length: " + names);
    }
}`,
    'By length: [SQL, Java, Spring]',
  ],
  [
    '2. Functional Interfaces',
    'Functional Interfaces',
    'A Functional Interface is an interface with exactly one abstract method (SAM). Annotating with @FunctionalInterface asks the compiler to enforce this rule.',
    [
      'Can still contain multiple default, static, and Object-overriding methods.',
      'Built-in package: java.util.function (Predicate, Function, Consumer, Supplier).',
      'Target type for lambdas and method references.',
    ],
    `@FunctionalInterface
interface PriceRule {
    double apply(double basePrice);
}

public class FunctionalInterfaceDemo {
    public static void main(String[] args) {
        PriceRule withGst = p -> p * 1.18;
        System.out.println("With GST: Rs." + withGst.apply(100));
    }
}`,
    'With GST: Rs.118.0',
  ],
  [
    '3. Predicate',
    'Predicate<T>',
    'Predicate<T> represents a boolean condition: boolean test(T t). It includes default combinators and(), or(), and negate() to compose complex filters cleanly.',
    [
      'Used in Stream.filter() and Collection.removeIf().',
      'Predicate.not(String::isBlank) negates cleanly (Java 11+).',
      'BiPredicate<T, U> accepts two arguments.',
    ],
    `import java.util.function.Predicate;

public class PredicateDemo {
    public static void main(String[] args) {
        Predicate<Double> above100 = amt -> amt > 100;
        Predicate<Double> below500 = amt -> amt < 500;
        System.out.println("250 in range? " + above100.and(below500).test(250.0));
    }
}`,
    '250 in range? true',
  ],
  [
    '4. Function',
    'Function<T, R>',
    'Function<T, R> transforms an input of type T into an output of type R via R apply(T t). Supports chaining with andThen() and compose().',
    [
      'Used in Stream.map() and Map.computeIfAbsent().',
      'f.andThen(g) runs f first, then g; f.compose(g) runs g first, then f.',
      'BiFunction<T, U, R> takes two inputs.',
    ],
    `import java.util.function.Function;

public class FunctionDemo {
    public static void main(String[] args) {
        Function<String, String> trim = String::trim;
        Function<String, Integer> len = String::length;
        System.out.println("Trimmed length: " + trim.andThen(len).apply("  Java21  "));
    }
}`,
    'Trimmed length: 6',
  ],
  [
    '5. Consumer',
    'Consumer<T>',
    'Consumer<T> performs an action on an input value without returning anything: void accept(T t). Used for printing, logging, or saving side effects.',
    [
      'Used by Iterable.forEach() and Optional.ifPresent().',
      'Supports chaining via andThen().',
      'BiConsumer<K, V> is used by Map.forEach().',
    ],
    `import java.util.function.Consumer;

public class ConsumerDemo {
    public static void main(String[] args) {
        Consumer<String> audit = msg -> System.out.println("[AUDIT] " + msg);
        audit.andThen(msg -> System.out.println("[NOTIFY] " + msg)).accept("PO#18 Approved");
    }
}`,
    '[AUDIT] PO#18 Approved\n[NOTIFY] PO#18 Approved',
  ],
  [
    '6. Supplier',
    'Supplier<T>',
    'Supplier<T> takes zero arguments and produces a value on demand via T get(), enabling lazy evaluation.',
    [
      'Used in Optional.orElseGet(supplier) so fallback values are computed ONLY if empty.',
      'Used in Objects.requireNonNull(obj, () -> "msg") for lazy error formatting.',
      'Also used as a factory interface.',
    ],
    `import java.time.Instant;
import java.util.function.Supplier;

public class SupplierDemo {
    public static void main(String[] args) {
        Supplier<String> timestamp = () -> Instant.now().toString();
        System.out.println("Generated: " + timestamp.get());
    }
}`,
    'Generated: 2026-12-17T08:30:00Z',
  ],
  [
    '7. Method References',
    'Method References (::)',
    'Method references are compact shorthand for lambdas that merely invoke an existing method: Static (Integer::parseInt), Bound instance (System.out::println), Unbound instance (String::toUpperCase), and Constructor (ArrayList::new).',
    [
      'Improves readability in Stream pipelines.',
      'Works only when parameters match the functional interface signature directly.',
      'Compiled identically to lambdas.',
    ],
    `import java.util.List;

public class MethodRefDemo {
    public static void main(String[] args) {
        List<String> nums = List.of("10", "20", "30");
        int sum = nums.stream().mapToInt(Integer::parseInt).sum();
        System.out.println("Sum: " + sum);
    }
}`,
    'Sum: 60',
  ],
  [
    '8. Constructor References',
    'Constructor References (Class::new)',
    'Constructor references (ClassName::new) refer to a constructor without invoking it immediately, matching Supplier<T> (no-arg) or Function<Arg, T> (1-arg).',
    [
      'Useful in Stream.map(Dto::new) or toArray(String[]::new).',
      'Compiler selects the overloaded constructor matching the functional interface.',
      'Clean factory pattern without boilerplate.',
    ],
    `import java.util.List;

public class ConstructorRefDemo {
    record Sku(String code) {}

    public static void main(String[] args) {
        List<Sku> skus = List.of("A01", "B02").stream().map(Sku::new).toList();
        System.out.println(skus);
    }
}`,
    '[Sku[code=A01], Sku[code=B02]]',
  ],
  [
    '9. Stream API',
    'Stream API Overview',
    'Stream<T> provides a declarative pipeline for processing sequences of data through lazy intermediate operations (filter, map, sorted) and a terminal operation (collect, count, reduce) that triggers execution.',
    [
      'Streams do NOT store data and do NOT mutate the source collection.',
      'A stream can only be consumed once (reusing throws IllegalStateException).',
      'Supports parallelStream() for CPU-intensive workloads.',
    ],
    `import java.util.List;

public class StreamIntroDemo {
    public static void main(String[] args) {
        long count = List.of(50, 120, 300, 80).stream()
            .filter(amt -> amt >= 100)
            .count();
        System.out.println("High-value count: " + count);
    }
}`,
    'High-value count: 2',
  ],
  [
    '10. filter()',
    'Stream.filter()',
    'filter(Predicate<? super T>) is a stateless intermediate operation that retains only elements matching the predicate.',
    [
      'Lazy: runs only when a terminal operation pulls elements.',
      'Can chain multiple filters or combine Predicates.',
      'Order of elements is preserved.',
    ],
    `import java.util.List;

public class FilterDemo {
    public static void main(String[] args) {
        var active = List.of("ACTIVE", "INACTIVE", "ACTIVE").stream()
            .filter("ACTIVE"::equals)
            .toList();
        System.out.println("Active count: " + active.size());
    }
}`,
    'Active count: 2',
  ],
  [
    '11. map()',
    'Stream.map()',
    'map(Function<? super T, ? extends R>) transforms every element in the stream 1-to-1 into a new value or type.',
    [
      'Use mapToInt/mapToLong/mapToDouble to avoid boxing overhead.',
      'Ideal for converting database entities into API DTOs.',
      'Lazy intermediate operation.',
    ],
    `import java.util.List;

public class MapDemo {
    public static void main(String[] args) {
        var upper = List.of("inv-1", "inv-2").stream()
            .map(String::toUpperCase)
            .toList();
        System.out.println(upper);
    }
}`,
    '[INV-1, INV-2]',
  ],
  [
    '12. flatMap()',
    'Stream.flatMap()',
    'flatMap() maps each element to a Stream and flattens all inner streams into a single continuous stream (1-to-many flattening).',
    [
      'Converts Stream<List<T>> into Stream<T>.',
      'Example: extracting all line items across a list of invoices.',
      'Also available on Optional<T> to avoid nested Optional<Optional<U>>.',
    ],
    `import java.util.List;

public class FlatMapDemo {
    public static void main(String[] args) {
        List<List<String>> orders = List.of(List.of("Bun", "Milk"), List.of("Cheese"));
        List<String> allItems = orders.stream().flatMap(List::stream).toList();
        System.out.println("Flattened: " + allItems);
    }
}`,
    'Flattened: [Bun, Milk, Cheese]',
  ],
  [
    '13. sorted()',
    'Stream.sorted()',
    'sorted() orders stream elements using natural Comparable order, or sorted(Comparator) for custom ordering.',
    [
      'Stateful intermediate operation (buffers elements to sort).',
      'Never mutates the original source collection.',
      'Combine with limit(N) for Top-N queries.',
    ],
    `import java.util.*;

public class SortedDemo {
    public static void main(String[] args) {
        var top2 = List.of(120, 450, 80, 300).stream()
            .sorted(Comparator.reverseOrder())
            .limit(2)
            .toList();
        System.out.println("Top 2: " + top2);
    }
}`,
    'Top 2: [450, 300]',
  ],
  [
    '14. distinct()',
    'Stream.distinct()',
    'distinct() returns a stream of unique elements, filtering out duplicates using Object.equals() and hashCode().',
    [
      'Preserves first-seen encounter order.',
      'For custom objects, ensure equals() and hashCode() are overridden.',
      'Stateful intermediate operation.',
    ],
    `import java.util.List;

public class DistinctDemo {
    public static void main(String[] args) {
        var unique = List.of("UPI", "NEFT", "UPI", "Cash").stream()
            .distinct()
            .toList();
        System.out.println("Unique modes: " + unique);
    }
}`,
    'Unique modes: [UPI, NEFT, Cash]',
  ],
  [
    '15. reduce()',
    'Stream.reduce()',
    'reduce(identity, accumulator) folds all elements of a stream into a single combined value—such as summing prices or finding the maximum.',
    [
      'Terminal operation.',
      'Identity must be a neutral element (0 for sum, 1 for product).',
      'Without identity, reduce() returns Optional<T>.',
    ],
    `import java.math.BigDecimal;
import java.util.List;

public class ReduceDemo {
    public static void main(String[] args) {
        BigDecimal total = List.of(new BigDecimal("25.50"), new BigDecimal("74.50"))
            .stream()
            .reduce(BigDecimal.ZERO, BigDecimal::add);
        System.out.println("Total: Rs." + total);
    }
}`,
    'Total: Rs.100.00',
  ],
  [
    '16. collect()',
    'Stream.collect()',
    'collect(Collector) is the primary terminal operation for materializing a Stream into Lists, Sets, Maps, grouped buckets (groupingBy), or joined Strings.',
    [
      'Collectors.groupingBy(keyFn, Collectors.summingDouble(...)) replaces complex loops.',
      'Collectors.partitioningBy(predicate) splits into true/false Map<Boolean, List<T>>.',
      'Java 16+ adds stream.toList() for unmodifiable Lists.',
    ],
    `import java.util.*;
import java.util.stream.Collectors;

public class CollectDemo {
    record Tx(String mode, double amt) {}

    public static void main(String[] args) {
        var txs = List.of(new Tx("UPI", 100), new Tx("NEFT", 250), new Tx("UPI", 50));
        Map<String, Double> byMode = txs.stream()
            .collect(Collectors.groupingBy(Tx::mode, Collectors.summingDouble(Tx::amt)));
        System.out.println(byMode);
    }
}`,
    '{NEFT=250.0, UPI=150.0}',
  ],
  [
    '17. forEach()',
    'Stream.forEach()',
    'forEach(Consumer) iterates over each element as a terminal operation to perform side effects like printing or sending notifications.',
    [
      'Do NOT mutate external lists inside forEach()—use map() + collect() instead.',
      'In parallel streams, forEach() order is non-deterministic; use forEachOrdered() if order matters.',
      'Consumes the stream.',
    ],
    `import java.util.List;

public class ForEachDemo {
    public static void main(String[] args) {
        List.of("INV-1", "INV-2").stream()
            .forEach(inv -> System.out.println("Dispatched: " + inv));
    }
}`,
    'Dispatched: INV-1\nDispatched: INV-2',
  ],
  [
    '18. Optional Class',
    'Optional<T> Class',
    'java.util.Optional<T> is a container object representing a value that may or may not be present, encouraging callers to handle missing results explicitly instead of risking NullPointerException.',
    [
      'Use Optional.ofNullable(val) when value might be null; Optional.of(val) throws on null.',
      'Prefer orElse(default), orElseGet(supplier), or orElseThrow(...) over raw .get().',
      'orElse(fn()) ALWAYS evaluates fn() even if present; orElseGet(fn) is lazy.',
    ],
    `import java.util.Optional;

public class OptionalDemo {
    static Optional<String> findOutlet(int id) {
        return id == 7 ? Optional.of("CK Bangalore") : Optional.empty();
    }

    public static void main(String[] args) {
        System.out.println(findOutlet(7).orElse("Unknown"));
        System.out.println(findOutlet(99).orElseGet(() -> "Fallback Outlet"));
    }
}`,
    'CK Bangalore\nFallback Outlet',
  ],
  [
    '19. Default Methods',
    'Default Methods in Interfaces',
    'Default methods allow interfaces to declare concrete method implementations using the default keyword, enabling backward-compatible interface evolution (like List.sort() and Collection.stream()).',
    [
      'Existing implementing classes inherit the default implementation automatically.',
      'Can be overridden by implementing classes.',
      'If two interfaces provide conflicting defaults, the class must override to resolve.',
    ],
    `interface AuditLog {
    String entityName();
    default void logCreate() {
        System.out.println("Created " + entityName());
    }
}

public class DefaultMethodDemo implements AuditLog {
    public String entityName() { return "PurchaseVoucher"; }
    public static void main(String[] args) { new DefaultMethodDemo().logCreate(); }
}`,
    'Created PurchaseVoucher',
  ],
  [
    '20. Static Interface Methods',
    'Static Interface Methods',
    'Static methods in interfaces belong strictly to the interface itself (e.g. List.of(), Comparator.comparing()) and are NOT inherited by implementing classes.',
    [
      'Called via InterfaceName.method().',
      'Keeps factory and utility helpers alongside the contract.',
      'Cannot be overridden in implementing classes.',
    ],
    `interface CurrencyUtil {
    static String formatInr(double amt) {
        return String.format("Rs.%.2f", amt);
    }
}

public class StaticInterfaceDemo {
    public static void main(String[] args) {
        System.out.println(CurrencyUtil.formatInr(250.5));
    }
}`,
    'Rs.250.50',
  ],
  [
    '21. Date and Time API',
    'Date and Time API (java.time)',
    'The java.time API (JSR-310) provides immutable, thread-safe date/time classes: LocalDate (date only), LocalTime (time only), LocalDateTime, ZonedDateTime, Instant (UTC epoch), and DateTimeFormatter.',
    [
      'Replaces mutable, poorly designed java.util.Date and Calendar.',
      'Months are 1-indexed (Month.DECEMBER == 12, not 11!).',
      'Every adjustment (plusDays, withDayOfMonth) returns a new instance.',
    ],
    `import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class DateTimeDemo {
    public static void main(String[] args) {
        LocalDate invoiceDate = LocalDate.of(2026, 12, 17);
        LocalDate dueDate = invoiceDate.plusDays(15);
        System.out.println("Due: " + dueDate.format(DateTimeFormatter.ISO_LOCAL_DATE));
    }
}`,
    'Due: 2027-01-01',
  ],
]

export const JAVA_L5_TO_L8 = [
  ...buildJavaLevel(5, 'Level 5: Collections Framework', 'Intermediate', L5),
  ...buildJavaLevel(6, 'Level 6: Generics', 'Intermediate', L6),
  ...buildJavaLevel(7, 'Level 7: Multithreading and Concurrency', 'Intermediate', L7),
  ...buildJavaLevel(8, 'Level 8: Java 8 Features', 'Production', L8),
]
