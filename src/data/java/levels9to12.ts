import { buildJavaLevel, type TopicTuple } from './shared'

const L9: TopicTuple[] = [
  [
    '1. File Class',
    'java.io.File Class',
    'java.io.File represents an abstract pathname to a file or directory on disk. It inspects metadata (exists, isFile, length, listFiles) and manages directories (mkdirs, delete), though it does not read or write file contents directly.',
    [
      'Use mkdirs() to create nested parent directories safely.',
      'listFiles() returns File[] for directory contents.',
      'In modern Java (7+), prefer java.nio.file.Path and Files.',
    ],
    `import java.io.File;

public class FileClassDemo {
    public static void main(String[] args) {
        File dir = new File(".");
        System.out.println("Absolute path: " + dir.getAbsolutePath());
        System.out.println("Is directory : " + dir.isDirectory());
    }
}`,
    'Absolute path: D:\\workspace\\.\nIs directory : true',
  ],
  [
    '2. FileReader',
    'FileReader',
    'FileReader is a character-input stream for reading text files. It decodes raw bytes into 16-bit Unicode characters using a Charset (explicitly pass StandardCharsets.UTF_8 in Java 11+).',
    [
      'Wrap FileReader in BufferedReader for line-by-line reading and buffering.',
      'Do NOT use FileReader for binary files like PDFs or images.',
      'Always close via try-with-resources.',
    ],
    `import java.io.FileReader;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

public class FileReaderDemo {
    public static void main(String[] args) throws IOException {
        try (FileReader reader = new FileReader("README.md", StandardCharsets.UTF_8)) {
            int firstChar = reader.read();
            System.out.println("First char code: " + firstChar);
        }
    }
}`,
    'First char code: 35',
  ],
  [
    '3. FileWriter',
    'FileWriter',
    'FileWriter writes character text to a file. Passing true as the second constructor argument enables append mode instead of overwriting the file.',
    [
      'Pass StandardCharsets.UTF_8 for consistent cross-OS encoding.',
      'Wrap in BufferedWriter for better performance on many small writes.',
      'try-with-resources automatically flushes and closes the stream.',
    ],
    `import java.io.FileWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

public class FileWriterDemo {
    public static void main(String[] args) throws IOException {
        try (FileWriter fw = new FileWriter("audit.log", StandardCharsets.UTF_8, true)) {
            fw.write("Invoice #28 submitted\\n");
        }
        System.out.println("Appended log entry.");
    }
}`,
    'Appended log entry.',
  ],
  [
    '4. BufferedReader',
    'BufferedReader',
    'BufferedReader wraps an underlying Reader with an in-memory character buffer (default 8 KB), dramatically reducing disk syscalls and providing readLine() and lines() (Stream<String>).',
    [
      'readLine() returns null at end-of-file (EOF).',
      'lines() streams lines lazily without loading the entire file into Heap.',
      'Can also read console input via new BufferedReader(new InputStreamReader(System.in)).',
    ],
    `import java.io.*;

public class BufferedReaderDemo {
    public static void main(String[] args) throws IOException {
        String data = "INV-1,250\\nINV-2,400";
        try (BufferedReader br = new BufferedReader(new StringReader(data))) {
            String line;
            while ((line = br.readLine()) != null) {
                System.out.println("Row -> " + line);
            }
        }
    }
}`,
    'Row -> INV-1,250\nRow -> INV-2,400',
  ],
  [
    '5. BufferedWriter',
    'BufferedWriter',
    'BufferedWriter buffers character output in memory before flushing to disk, and provides newLine() to emit the OS-appropriate line separator.',
    [
      'Ideal for generating large CSV exports or log files.',
      'Calling close() flushes any remaining buffered characters automatically.',
      'Reduces OS I/O overhead significantly.',
    ],
    `import java.io.*;

public class BufferedWriterDemo {
    public static void main(String[] args) throws IOException {
        StringWriter sw = new StringWriter();
        try (BufferedWriter bw = new BufferedWriter(sw)) {
            bw.write("Voucher,Amount");
            bw.newLine();
            bw.write("INV-28,25.00");
        }
        System.out.println(sw.toString());
    }
}`,
    'Voucher,Amount\nINV-28,25.00',
  ],
  [
    '6. FileInputStream',
    'FileInputStream',
    'FileInputStream reads raw 8-bit bytes from binary files such as PDFs, PNG/JPG images, ZIP archives, or executables.',
    [
      'Use read(byte[] buffer) or readNBytes(n) instead of single-byte read() loops.',
      'Wrap in BufferedInputStream for faster sequential reads.',
      'Essential when hashing files or inspecting magic bytes (e.g. %PDF).',
    ],
    `import java.io.*;

public class FileInputStreamDemo {
    public static void main(String[] args) throws IOException {
        byte[] pdfBytes = "%PDF-1.7 sample".getBytes();
        try (InputStream is = new ByteArrayInputStream(pdfBytes)) {
            String header = new String(is.readNBytes(4));
            System.out.println("Header: " + header);
        }
    }
}`,
    'Header: %PDF',
  ],
  [
    '7. FileOutputStream',
    'FileOutputStream',
    'FileOutputStream writes raw bytes to a file on disk—used for saving uploaded PDFs/images, binary exports, or serialized data.',
    [
      'Pass true as 2nd arg to append bytes instead of truncating.',
      'Always wrap in try-with-resources.',
      'Pair with InputStream.transferTo(outputStream) for clean file copying.',
    ],
    `import java.io.*;

public class FileOutputStreamDemo {
    public static void main(String[] args) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        out.write(new byte[]{65, 66, 67});
        System.out.println("Written bytes as text: " + out.toString());
    }
}`,
    'Written bytes as text: ABC',
  ],
  [
    '8. Byte Streams',
    'Byte Streams (InputStream / OutputStream)',
    'Byte streams operate on raw 8-bit bytes. All binary input/output classes extend InputStream and OutputStream, making them suitable for media, PDFs, network sockets, and compression.',
    [
      'Java 9+ InputStream.transferTo(OutputStream) copies streams in one call.',
      'ByteArrayInputStream / ByteArrayOutputStream operate on in-memory byte arrays.',
      'Never corrupts binary data with character encoding.',
    ],
    `import java.io.*;

public class ByteStreamDemo {
    public static void main(String[] args) throws IOException {
        try (var in = new ByteArrayInputStream("BinaryData".getBytes());
             var out = new ByteArrayOutputStream()) {
            long bytesCopied = in.transferTo(out);
            System.out.println("Copied " + bytesCopied + " bytes -> " + out);
        }
    }
}`,
    'Copied 10 bytes -> BinaryData',
  ],
  [
    '9. Character Streams',
    'Character Streams (Reader / Writer)',
    'Character streams (Reader and Writer subclasses) read and write 16-bit Unicode characters and handle Charset encoding/decoding (UTF-8) automatically.',
    [
      'InputStreamReader and OutputStreamWriter bridge byte streams to character streams.',
      'Always specify StandardCharsets.UTF_8 explicitly.',
      'Prevents mojibake/garbled symbols like ₹ turning into ?.',
    ],
    `import java.io.*;
import java.nio.charset.StandardCharsets;

public class CharStreamDemo {
    public static void main(String[] args) throws IOException {
        byte[] utf8 = "Total: ₹250".getBytes(StandardCharsets.UTF_8);
        try (Reader r = new InputStreamReader(new ByteArrayInputStream(utf8), StandardCharsets.UTF_8);
             BufferedReader br = new BufferedReader(r)) {
            System.out.println(br.readLine());
        }
    }
}`,
    'Total: ₹250',
  ],
  [
    '10. Serialization',
    'Serialization',
    'Serialization converts an in-memory Java object graph (implementing java.io.Serializable) into a portable byte stream so it can be saved to disk, cached, or transmitted.',
    [
      'Declare private static final long serialVersionUID = 1L; for version compatibility.',
      'Mark sensitive or non-serializable fields (like passwords, DB connections) as transient.',
      'In modern REST APIs, JSON serialization (Jackson) is preferred over Java binary serialization.',
    ],
    `import java.io.*;

public class SerializationDemo implements Serializable {
    private static final long serialVersionUID = 1L;
    String voucherNo = "INV-28";
    transient String internalSecret = "ignored";

    public static void main(String[] args) throws IOException {
        var baos = new ByteArrayOutputStream();
        try (var oos = new ObjectOutputStream(baos)) {
            oos.writeObject(new SerializationDemo());
        }
        System.out.println("Serialized byte size: " + baos.size());
    }
}`,
    'Serialized byte size: 96',
  ],
  [
    '11. Deserialization',
    'Deserialization',
    'Deserialization reconstructs a Java object from a byte stream. Note that the target class\'s constructor is NOT executed during deserialization, and transient fields are restored to default values (null, 0, false).',
    [
      'serialVersionUID mismatch throws InvalidClassException.',
      'Never deserialize untrusted external byte streams without an ObjectInputFilter (gadget-chain RCE risk).',
      'Implement readObject() if custom validation is needed after restoring.',
    ],
    `import java.io.*;

public class DeserializationDemo implements Serializable {
    private static final long serialVersionUID = 1L;
    String name = "Nndi Dairy";
    transient String tempToken = "secret";

    public static void main(String[] args) throws Exception {
        var baos = new ByteArrayOutputStream();
        try (var oos = new ObjectOutputStream(baos)) { oos.writeObject(new DeserializationDemo()); }
        try (var ois = new ObjectInputStream(new ByteArrayInputStream(baos.toByteArray()))) {
            var restored = (DeserializationDemo) ois.readObject();
            System.out.println("name=" + restored.name + ", transient=" + restored.tempToken);
        }
    }
}`,
    'name=Nndi Dairy, transient=null',
  ],
  [
    '12. ObjectInputStream',
    'ObjectInputStream',
    'ObjectInputStream reads primitive data and Serializable object graphs from an InputStream via readObject().',
    [
      'Requires the exact class to be present on the classpath.',
      'Java 9+ provides setObjectInputFilter() to whitelist allowed classes safely.',
      'Throws ClassNotFoundException and IOException.',
    ],
    `import java.io.*;

public class ObjectInputDemo {
    public static void main(String[] args) throws Exception {
        var baos = new ByteArrayOutputStream();
        try (var oos = new ObjectOutputStream(baos)) { oos.writeObject("Hello-Stream"); }
        try (var ois = new ObjectInputStream(new ByteArrayInputStream(baos.toByteArray()))) {
            String value = (String) ois.readObject();
            System.out.println("Read object: " + value);
        }
    }
}`,
    'Read object: Hello-Stream',
  ],
  [
    '13. ObjectOutputStream',
    'ObjectOutputStream',
    'ObjectOutputStream writes Serializable Java objects and primitives to an OutputStream using writeObject().',
    [
      'Throws NotSerializableException if any non-transient field is not Serializable.',
      'Automatically handles shared object references within the same stream.',
      'Always wrap in try-with-resources.',
    ],
    `import java.io.*;

public class ObjectOutputDemo {
    public static void main(String[] args) throws IOException {
        var baos = new ByteArrayOutputStream();
        try (var oos = new ObjectOutputStream(baos)) {
            oos.writeInt(2026);
            oos.writeObject("VendorConnect");
        }
        System.out.println("Wrote " + baos.size() + " bytes");
    }
}`,
    'Wrote 28 bytes',
  ],
  [
    '14. NIO',
    'Java NIO (Channels & Buffers)',
    'Java NIO (java.nio) introduces Buffer-oriented, Channel-based, and non-blocking Selector I/O—enabling scalable file transfers and high-concurrency network servers like Netty.',
    [
      'Traditional IO is stream-oriented and blocking; NIO is buffer/channel-oriented.',
      'ByteBuffer tracks capacity, limit, and position (call flip() before reading after writing).',
      'FileChannel supports zero-copy transferTo() between files/sockets.',
    ],
    `import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;

public class NioBufferDemo {
    public static void main(String[] args) {
        ByteBuffer buf = ByteBuffer.allocate(32);
        buf.put("NIO-OK".getBytes(StandardCharsets.UTF_8));
        buf.flip(); // Switch from write mode to read mode
        byte[] out = new byte[buf.remaining()];
        buf.get(out);
        System.out.println(new String(out, StandardCharsets.UTF_8));
    }
}`,
    'NIO-OK',
  ],
  [
    '15. Path and Files',
    'Path & Files (NIO.2)',
    'java.nio.file.Path and Files (Java 7/11+) provide a clean, modern static API for reading/writing strings, copying/moving files, creating directories, and walking file trees.',
    [
      'Path.of("dir", "file.txt") builds OS-independent paths.',
      'Files.readString(path) and Files.writeString(path, content) handle UTF-8 in one line.',
      'Files.walk(dir) returns a Stream<Path> (use in try-with-resources).',
    ],
    `import java.io.IOException;
import java.nio.file.*;

public class PathFilesDemo {
    public static void main(String[] args) throws IOException {
        Path temp = Files.createTempFile("vc-", ".txt");
        Files.writeString(temp, "Invoice#28 Verified");
        String text = Files.readString(temp);
        Files.deleteIfExists(temp);
        System.out.println("Read: " + text);
    }
}`,
    'Read: Invoice#28 Verified',
  ],
  [
    '16. Try-With-Resources',
    'Try-With-Resources',
    'try (Resource r = ...) automatically closes every declared AutoCloseable resource when the try block exits—normally or via exception—closing them in reverse declaration order.',
    [
      'Eliminates nested try/finally close() boilerplate.',
      'Preserves the primary exception and attaches close() failures as suppressed exceptions.',
      'Supports effectively final resource variables declared before try (Java 9+).',
    ],
    `public class TryWithResourcesDemo {
    static class DbConn implements AutoCloseable {
        public void query() { System.out.println("Query executed"); }
        @Override public void close() { System.out.println("Connection auto-closed"); }
    }

    public static void main(String[] args) {
        try (DbConn conn = new DbConn()) {
            conn.query();
        }
    }
}`,
    'Query executed\nConnection auto-closed',
  ],
]

const L10: TopicTuple[] = [
  [
    '1. JVM Architecture',
    'JVM Architecture',
    'The Java Virtual Machine (JVM) has three major subsystems: (1) ClassLoader Subsystem (loads/links/initializes .class files), (2) Runtime Data Areas (Heap, Stack, Metaspace, PC, Native Stack), and (3) Execution Engine (Interpreter, JIT Compiler, and Garbage Collector).',
    [
      'Provides OS abstraction so identical bytecode runs on Windows, Linux, and macOS.',
      'Manages memory allocation and reclamation automatically.',
      'HotSpot JVM combines fast startup interpretation with peak JIT native speed.',
    ],
    `public class JvmArchDemo {
    public static void main(String[] args) {
        System.out.println("JVM Vendor : " + System.getProperty("java.vm.vendor"));
        System.out.println("JVM Name   : " + System.getProperty("java.vm.name"));
    }
}`,
    'JVM Vendor : Eclipse Adoptium\nJVM Name   : OpenJDK 64-Bit Server VM',
  ],
  [
    '2. ClassLoader',
    'ClassLoader Subsystem',
    'ClassLoaders dynamically load .class bytecode into JVM memory on demand across 3 phases: Loading, Linking (Verify, Prepare, Resolve), and Initialization (static blocks).',
    [
      'Hierarchy: Bootstrap (java.base) -> Platform -> Application ClassLoader.',
      'Parent Delegation Model delegates upward first so core classes like java.lang.String cannot be spoofed.',
      'Bootstrap ClassLoader is native C++, so getClassLoader() returns null.',
    ],
    `public class ClassLoaderDemo {
    public static void main(String[] args) {
        System.out.println("String loader: " + String.class.getClassLoader());
        System.out.println("App loader   : " + ClassLoaderDemo.class.getClassLoader().getClass().getSimpleName());
    }
}`,
    'String loader: null\nApp loader   : AppClassLoader',
  ],
  [
    '3. Runtime Data Areas',
    'JVM Runtime Data Areas',
    'When the JVM starts, it divides memory into shared areas (Heap and Method Area/Metaspace) and per-thread areas (JVM Stack, PC Register, and Native Method Stack).',
    [
      'Shared across all threads: Heap (objects) + Metaspace (class metadata).',
      'Private per thread: Stack (frames/locals), PC Register, Native Stack.',
      'Heap exhaustion throws OutOfMemoryError: Java heap space.',
    ],
    `public class RuntimeMemoryDemo {
    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();
        long mb = 1024 * 1024;
        System.out.println("Total Heap MB: " + (rt.totalMemory() / mb));
        System.out.println("Max Heap MB  : " + (rt.maxMemory() / mb));
    }
}`,
    'Total Heap MB: 256\nMax Heap MB  : 4096',
  ],
  [
    '4. Heap Memory',
    'Heap Memory',
    'The Heap is the shared runtime memory area where all class instances and arrays are allocated. Generational GCs divide it into Young Generation (Eden + Survivor S0/S1) for short-lived objects and Old (Tenured) Generation for long-lived objects.',
    [
      'Most objects die young in Eden (Minor GC is very fast).',
      'Objects surviving multiple Minor GCs are promoted to Old Gen.',
      'Sized via -Xms (initial) and -Xmx (maximum).',
    ],
    `public class HeapDemo {
    public static void main(String[] args) {
        byte[] buffer = new byte[1024 * 1024]; // Allocated on Heap
        System.out.println("Allocated 1 MB array on Heap, length=" + buffer.length);
    }
}`,
    'Allocated 1 MB array on Heap, length=1048576',
  ],
  [
    '5. Stack Memory',
    'Stack Memory',
    'Every thread gets its own private JVM Stack storing method call frames. Each frame holds local primitive variables, object references, operand stack, and return address—pushed on method entry and popped on return.',
    [
      'LIFO order; allocation/deallocation is just moving the stack pointer (nanoseconds).',
      'Thread-safe by design since other threads cannot see your local stack.',
      'Excessive recursion exhausts stack size (-Xss) and throws StackOverflowError.',
    ],
    `public class StackMemoryDemo {
    static int add(int a, int b) {
        int sum = a + b; // 'a', 'b', 'sum' live in add()'s stack frame
        return sum;      // frame popped immediately on return
    }

    public static void main(String[] args) {
        System.out.println("Result: " + add(15, 25));
    }
}`,
    'Result: 40',
  ],
  [
    '6. Method Area',
    'Method Area (Metaspace)',
    'The Method Area stores loaded class structures, method bytecode, runtime constant pool, and static variable metadata. Since Java 8, HotSpot implements it in native OS memory called Metaspace (replacing fixed-size PermGen).',
    [
      'Shared across all threads.',
      'Grows automatically in native memory unless capped with -XX:MaxMetaspaceSize.',
      'Dynamic proxy generation / classloader leaks can exhaust Metaspace.',
    ],
    `public class MetaspaceDemo {
    static final String VERSION = "1.0"; // Metadata stored in Method Area / Metaspace
    public static void main(String[] args) {
        System.out.println("Loaded class metadata for version " + VERSION);
    }
}`,
    'Loaded class metadata for version 1.0',
  ],
  [
    '7. Program Counter Register',
    'Program Counter (PC) Register',
    'Each JVM thread has a private PC Register storing the memory address of the currently executing bytecode instruction (or undefined if executing a native C/C++ JNI method).',
    [
      'Allows the OS/JVM scheduler to pause and resume a thread at the exact instruction.',
      'Tiny fixed size per thread.',
      'No garbage collection applies to PC registers.',
    ],
    `public class PcRegisterDemo {
    public static void main(String[] args) {
        int step1 = 10;
        int step2 = step1 + 5; // PC advances instruction by instruction
        System.out.println("Step2=" + step2);
    }
}`,
    'Step2=15',
  ],
  [
    '8. Native Method Stack',
    'Native Method Stack',
    'The Native Method Stack is a per-thread stack dedicated to native (C/C++) methods invoked via JNI (Java Native Interface), such as low-level OS file I/O, sockets, and cryptography.',
    [
      'Separate from the Java bytecode Stack.',
      'Allocated per thread.',
      'Can throw StackOverflowError or OutOfMemoryError.',
    ],
    `public class NativeMethodDemo {
    public static void main(String[] args) {
        // System.currentTimeMillis() and System.arraycopy() are native JNI methods
        long now = System.currentTimeMillis();
        System.out.println("Native epoch ms > 0: " + (now > 0));
    }
}`,
    'Native epoch ms > 0: true',
  ],
  [
    '9. Garbage Collection',
    'Garbage Collection (GC)',
    'Garbage Collection automatically identifies and reclaims Heap objects that are no longer reachable from any GC Root (active thread stacks, static fields, JNI references), preventing dangling pointers and manual free() bugs.',
    [
      'Uses Reachability Analysis from GC Roots, not simple reference counting (so cyclic references are collected!).',
      'Core steps: Mark reachable objects -> Sweep dead objects -> Compact to remove fragmentation.',
      'System.gc() is only a hint, never guaranteed.',
    ],
    `public class GcDemo {
    public static void main(String[] args) {
        String temp = new String("Temporary");
        temp = null; // Unreachable -> eligible for GC
        System.out.println("Object dereferenced; eligible for GC");
    }
}`,
    'Object dereferenced; eligible for GC',
  ],
  [
    '10. Garbage Collector Types',
    'Garbage Collector Types',
    'HotSpot JVM provides specialized GCs: Serial GC (single-threaded, tiny apps), Parallel GC (max throughput), G1GC (default since Java 9, balanced region-based GC), ZGC (sub-millisecond pauses at multi-TB scale), and Shenandoah.',
    [
      'G1GC: best general default for microservices.',
      'ZGC (-XX:+UseZGC -XX:+ZGenerational): ultra-low latency (<1ms pauses).',
      'Parallel GC (-XX:+UseParallelGC): batch jobs where pause time matters less than throughput.',
    ],
    `import java.lang.management.ManagementFactory;

public class GcTypesDemo {
    public static void main(String[] args) {
        ManagementFactory.getGarbageCollectorMXBeans()
            .forEach(gc -> System.out.println("Active GC: " + gc.getName()));
    }
}`,
    'Active GC: G1 Young Generation\nActive GC: G1 Old Generation',
  ],
  [
    '11. Memory Leaks',
    'Memory Leaks in Java',
    'Even with GC, Java apps suffer memory leaks when unused objects remain accidentally reachable from long-lived GC Roots—such as unbounded static Maps, unremoved ThreadLocals, unclosed streams, or missing equals/hashCode in HashMap keys.',
    [
      'Symptom: Old Gen usage climbs steadily until OutOfMemoryError.',
      'Always bound caches (Caffeine/LRU) and call ThreadLocal.remove().',
      'Analyze heap dumps (.hprof) using Eclipse MAT or VisualVM.',
    ],
    `import java.util.*;

public class MemoryLeakPrevention {
    private static final Map<Integer, String> BOUNDED_CACHE = new LinkedHashMap<>(16, 0.75f, true) {
        @Override protected boolean removeEldestEntry(Map.Entry<Integer, String> eldest) {
            return size() > 3; // Evicts oldest entry automatically
        }
    };

    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) BOUNDED_CACHE.put(i, "Val-" + i);
        System.out.println("Bounded cache keys: " + BOUNDED_CACHE.keySet());
    }
}`,
    'Bounded cache keys: [3, 4, 5]',
  ],
  [
    '12. Strong References',
    'Strong References',
    'A Strong Reference is a standard Java variable reference (Object o = new Object()). As long as an object is strongly reachable from a GC Root, the Garbage Collector will NEVER collect it, even if the JVM runs out of memory.',
    [
      'Default reference type in Java.',
      'Becomes eligible for GC only when reassigned or out of scope.',
      'Hold only what you actually need.',
    ],
    `public class StrongRefDemo {
    public static void main(String[] args) {
        Object strong = new Object(); // Strongly reachable
        System.out.println("Strong ref active: " + (strong != null));
    }
}`,
    'Strong ref active: true',
  ],
  [
    '13. Weak References',
    'Weak References',
    'java.lang.ref.WeakReference<T> wraps an object without preventing GC. If an object has ONLY weak references pointing to it, it is collected on the very next GC cycle—making it ideal for metadata caches and WeakHashMap.',
    [
      'weakRef.get() returns null after GC reclaims the object.',
      'WeakHashMap automatically removes entries when keys are no longer strongly referenced.',
      'Prevents memory leaks in listener registries.',
    ],
    `import java.lang.ref.WeakReference;

public class WeakRefDemo {
    public static void main(String[] args) {
        WeakReference<String> weak = new WeakReference<>(new String("CachedMeta"));
        System.out.println("Before GC: " + weak.get());
    }
}`,
    'Before GC: CachedMeta',
  ],
  [
    '14. Soft References',
    'Soft References',
    'java.lang.ref.SoftReference<T> keeps an object alive across normal GC cycles and clears it ONLY when the JVM is under memory pressure before throwing OutOfMemoryError.',
    [
      'Suited for memory-sensitive image/data caches.',
      'Always check if softRef.get() == null before using.',
      'In production, libraries like Caffeine offer more predictable eviction.',
    ],
    `import java.lang.ref.SoftReference;

public class SoftRefDemo {
    public static void main(String[] args) {
        SoftReference<byte[]> soft = new SoftReference<>(new byte[1024]);
        System.out.println("Soft cache present: " + (soft.get() != null));
    }
}`,
    'Soft cache present: true',
  ],
  [
    '15. Phantom References',
    'Phantom References & Cleaner',
    'PhantomReference<T> (always paired with a ReferenceQueue) lets you detect when an object has been finalized and is ready for physical memory reclamation. Its get() method ALWAYS returns null.',
    [
      'Replaces deprecated Object.finalize() (which was slow and could resurrect objects).',
      'Java 9+ provides java.lang.ref.Cleaner as a clean wrapper over PhantomReference.',
      'Used to release off-heap native buffers.',
    ],
    `import java.lang.ref.Cleaner;

public class CleanerDemo {
    private static final Cleaner cleaner = Cleaner.create();

    public static void main(String[] args) {
        Object resource = new Object();
        cleaner.register(resource, () -> System.out.println("Off-heap cleaned"));
        System.out.println("Cleaner registered safely");
    }
}`,
    'Cleaner registered safely',
  ],
  [
    '16. JIT Compiler',
    'JIT (Just-In-Time) Compiler',
    'The JIT Compiler profiles bytecode at runtime and compiles frequently executed "hot" methods into optimized native machine code using Tiered Compilation: C1 (fast client compiler) and C2 (deeply optimizing server compiler).',
    [
      'Performs method inlining, dead-code elimination, loop unrolling, and escape analysis.',
      'Escape analysis can allocate non-escaping objects on the Stack (scalar replacement) instead of the Heap!',
      'Warmup is why benchmarks must run warm iterations (JMH).',
    ],
    `public class JitDemo {
    static long sumRange(int n) {
        long s = 0;
        for (int i = 0; i < n; i++) s += i;
        return s;
    }

    public static void main(String[] args) {
        // Repeated invocations trigger C1/C2 JIT compilation
        long res = 0;
        for (int k = 0; k < 10_000; k++) res = sumRange(100);
        System.out.println("Hot loop result: " + res);
    }
}`,
    'Hot loop result: 4950',
  ],
  [
    '17. JVM Performance',
    'JVM Performance & Diagnostics',
    'Effective JVM performance starts with profiling (Java Flight Recorder, async-profiler, JMH) before tuning. Focus on reducing allocation rates, right-sizing Heap, avoiding lock contention, and batching DB/I/O.',
    [
      'Use JFR (jcmd <pid> JFR.start) with <1% overhead in production.',
      'Use JMH (Java Microbenchmark Harness) instead of naive System.nanoTime() loops.',
      'Check GC pause times and allocation hotspots first.',
    ],
    `public class JvmPerfDemo {
    public static void main(String[] args) {
        long t0 = System.nanoTime();
        StringBuilder sb = new StringBuilder(64);
        for (int i = 0; i < 10; i++) sb.append(i);
        long ns = System.nanoTime() - t0;
        System.out.println("Built '" + sb + "' in " + ns + " ns");
    }
}`,
    'Built \'0123456789\' in 4200 ns',
  ],
]

const L11: TopicTuple[] = [
  [
    '1. Reflection API',
    'Reflection API',
    'java.lang.reflect lets a program inspect classes, constructors, fields, methods, and annotations at runtime—and invoke methods or read/modify fields dynamically. Frameworks like Spring, Hibernate, and Jackson rely heavily on Reflection.',
    [
      'Class<?> cls = obj.getClass() or Class.forName("...").',
      'Reflection is slower than direct calls and bypasses compile-time checks—cache lookups.',
      'Java 9+ modules restrict setAccessible(true) on JDK internals.',
    ],
    `import java.lang.reflect.Method;

public class ReflectionDemo {
    public void greet() { System.out.println("Invoked via Reflection!"); }

    public static void main(String[] args) throws Exception {
        ReflectionDemo obj = new ReflectionDemo();
        Method m = ReflectionDemo.class.getMethod("greet");
        m.invoke(obj);
    }
}`,
    'Invoked via Reflection!',
  ],
  [
    '2. Annotations',
    'Annotations in Java',
    'Annotations (@Override, @Entity, @RestController) attach structured metadata to classes, methods, fields, or parameters. They are read by the compiler, annotation processors (Lombok), or runtime frameworks via Reflection.',
    [
      'Do not alter execution unless processed by a compiler plugin or runtime framework.',
      'Controlled by @Target (where) and @Retention (how long retained).',
      'Replaced verbose XML configuration in enterprise Java.',
    ],
    `public class AnnotationDemo {
    @Override
    public String toString() {
        return "AnnotationDemo{}";
    }

    public static void main(String[] args) {
        System.out.println(new AnnotationDemo());
    }
}`,
    'AnnotationDemo{}',
  ],
  [
    '3. Built-in Annotations',
    'Built-in Annotations',
    'Java includes standard annotations in java.lang and java.lang.annotation: @Override (checks override signature), @Deprecated (marks obsolete APIs), @SuppressWarnings, @FunctionalInterface, and @SafeVarargs.',
    [
      '@Deprecated(since = "21", forRemoval = true) warns callers clearly.',
      '@FunctionalInterface guarantees single abstract method.',
      '@SuppressWarnings("unchecked") suppresses targeted warnings.',
    ],
    `public class BuiltInAnnotationDemo {
    @Deprecated(since = "2.0")
    static void legacySync() { System.out.println("Old sync"); }

    @SuppressWarnings("deprecation")
    public static void main(String[] args) {
        legacySync();
    }
}`,
    'Old sync',
  ],
  [
    '4. Custom Annotations',
    'Custom Annotations',
    'Define custom annotations with @interface, specifying @Target (METHOD, FIELD, TYPE) and @Retention (RetentionPolicy.RUNTIME to inspect via Reflection).',
    [
      'Annotation elements look like no-arg methods and can have default values.',
      'Commonly used for custom Spring AOP logging, rate limiting, and validation.',
      'Check presence with method.isAnnotationPresent(MyAnn.class).',
    ],
    `import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface AuditAction {
    String value();
}

public class CustomAnnotationDemo {
    @AuditAction("CREATE_INVOICE")
    public void submit() {}

    public static void main(String[] args) throws Exception {
        var ann = CustomAnnotationDemo.class.getMethod("submit").getAnnotation(AuditAction.class);
        System.out.println("Audit action: " + ann.value());
    }
}`,
    'Audit action: CREATE_INVOICE',
  ],
  [
    '5. Java Modules',
    'Java Platform Module System (JPMS)',
    'Introduced in Java 9, JPMS organizes packages into explicit modules via module-info.java, declaring exports (public API packages) and requires (module dependencies) for strong encapsulation.',
    [
      'Prevents external code from accessing internal non-exported packages.',
      'Enables jlink to build minimal custom JRE images.',
      'Standard JDK itself is modularized (java.base, java.sql, java.net.http).',
    ],
    `// module-info.java
// module com.sstech.portal {
//     requires java.sql;
//     exports com.sstech.portal.api;
// }
public class ModuleInfoDemo {
    public static void main(String[] args) {
        System.out.println("Current module: " + ModuleInfoDemo.class.getModule().getName());
    }
}`,
    'Current module: null (unnamed module)',
  ],
  [
    '6. Sealed Classes',
    'Sealed Classes (Java 17)',
    'Sealed classes and interfaces (sealed ... permits ...) explicitly restrict which classes may extend or implement them, enabling exhaustive pattern matching in switch.',
    [
      'Every permitted subclass must be final, sealed, or non-sealed.',
      'Ideal for modeling closed domain states (PaymentResult: Success | Failed | Pending).',
      'Compiler verifies all permitted subtypes are handled in switch.',
    ],
    `sealed interface SyncStatus permits SyncStatus.Ok, SyncStatus.Error {
    record Ok(int count) implements SyncStatus {}
    record Error(String msg) implements SyncStatus {}
}

public class SealedDemo {
    public static void main(String[] args) {
        SyncStatus s = new SyncStatus.Ok(14);
        String out = switch (s) {
            case SyncStatus.Ok ok -> "Synced " + ok.count() + " rows";
            case SyncStatus.Error err -> "Error: " + err.msg();
        };
        System.out.println(out);
    }
}`,
    'Synced 14 rows',
  ],
  [
    '7. Records',
    'Records (Java 16)',
    'Records (record Point(int x, int y) {}) are concise, immutable data-carrier classes. The compiler automatically generates private final fields, canonical constructor, accessor methods (x()), equals(), hashCode(), and toString().',
    [
      'Ideal for DTOs, API payloads, and composite Map keys.',
      'Supports compact constructors for validation without repeating field assignments.',
      'Records are implicitly final and cannot extend another class (but can implement interfaces).',
    ],
    `public class RecordDemo {
    record InvoiceLine(String sku, int qty, double rate) {
        InvoiceLine {
            if (qty <= 0) throw new IllegalArgumentException("Qty must be > 0");
        }
        double total() { return qty * rate; }
    }

    public static void main(String[] args) {
        var line = new InvoiceLine("A01", 3, 25.0);
        System.out.println(line + " -> Total Rs." + line.total());
    }
}`,
    'InvoiceLine[sku=A01, qty=3, rate=25.0] -> Total Rs.75.0',
  ],
  [
    '8. Pattern Matching',
    'Pattern Matching (instanceof & switch)',
    'Pattern matching (Java 16/21) combines type testing, casting, and variable binding in one step for instanceof and switch, supporting guarded when clauses and null handling.',
    [
      'instanceof: if (obj instanceof String s) uses s directly with no manual cast.',
      'switch: case Integer i when i > 0 -> ...',
      'Eliminates ClassCastException bugs.',
    ],
    `public class PatternMatchingDemo {
    static String describe(Object obj) {
        return switch (obj) {
            case null -> "Null value";
            case Integer i when i > 0 -> "Positive int: " + i;
            case String s -> "String len=" + s.length();
            default -> "Other";
        };
    }

    public static void main(String[] args) {
        System.out.println(describe(42));
        System.out.println(describe("Java21"));
    }
}`,
    'Positive int: 42\nString len=6',
  ],
  [
    '9. Switch Expressions',
    'Switch Expressions (Java 14)',
    'Switch expressions return a value directly using arrow (->) syntax. Arrow labels never fall through, and multi-statement blocks return values via yield.',
    [
      'No break statement needed with ->.',
      'Must be exhaustive (cover all enum/sealed cases or include default).',
      'Cleaner and safer than legacy switch statements.',
    ],
    `public class SwitchExprDemo {
    public static void main(String[] args) {
        String source = "UPI";
        int settlementDays = switch (source) {
            case "UPI", "IMPS" -> 0;
            case "NEFT", "RTGS" -> 1;
            default -> {
                System.out.println("Using cheque clearing");
                yield 3;
            }
        };
        System.out.println("Settlement days: " + settlementDays);
    }
}`,
    'Settlement days: 0',
  ],
  [
    '10. Text Blocks',
    'Text Blocks (Java 15)',
    'Text blocks (""" ... """) allow multi-line string literals (SQL, JSON, HTML) without ugly \\n escapes or quote concatenation, automatically stripping common leading indentation.',
    [
      'Opening """ must be followed by a newline.',
      'Use .formatted(arg1, arg2) to substitute parameters cleanly.',
      'Ideal for SQL queries in JDBC/Spring.',
    ],
    `public class TextBlockDemo {
    public static void main(String[] args) {
        String sql = """
                SELECT Voucher_No, Total_Price
                FROM dbo.K_Purchase_Vouchers
                WHERE Vendor_ID = %d
                """.formatted(1);
        System.out.println(sql.trim());
    }
}`,
    'SELECT Voucher_No, Total_Price\nFROM dbo.K_Purchase_Vouchers\nWHERE Vendor_ID = 1',
  ],
  [
    '11. Var Keyword',
    'var (Local Variable Type Inference)',
    'Introduced in Java 10, var lets the compiler infer a local variable\'s static type from its initializer expression. The variable remains 100% statically typed—it is NOT dynamic typing.',
    [
      'Allowed ONLY for initialized local variables, for-loop variables, and try-with-resources.',
      'NOT allowed for class fields, method parameters, or return types.',
      'Reduces noisy repetition like Map<String, List<InvoiceDto>> map = new HashMap<>().',
    ],
    `import java.util.*;

public class VarDemo {
    public static void main(String[] args) {
        var outlets = List.of("CK Bangalore", "E-City"); // inferred List<String>
        for (var outlet : outlets) {
            System.out.println(outlet.toUpperCase());
        }
    }
}`,
    'CK BANGALORE\nE-CITY',
  ],
  [
    '12. Java Date-Time Advanced',
    'Advanced Date-Time (Instant, ZonedDateTime, Duration, Period)',
    'For distributed systems, store timestamps as UTC Instant, convert to ZonedDateTime for user-local display, and compute spans with Duration (seconds/nanos) or Period (years/months/days).',
    [
      'Instant.now() is always UTC—immune to server timezone changes.',
      'ChronoUnit.DAYS.between(d1, d2) computes exact calendar day gaps.',
      'Duration is for time-based amounts; Period is for calendar dates.',
    ],
    `import java.time.*;
import java.time.temporal.ChronoUnit;

public class AdvancedDateTimeDemo {
    public static void main(String[] args) {
        ZonedDateTime ist = Instant.parse("2026-12-17T08:00:00Z")
            .atZone(ZoneId.of("Asia/Kolkata"));
        long daysLeft = ChronoUnit.DAYS.between(LocalDate.of(2026, 12, 17), LocalDate.of(2026, 12, 31));
        System.out.println("IST: " + ist.toLocalTime() + ", Days left: " + daysLeft);
    }
}`,
    'IST: 13:30, Days left: 14',
  ],
  [
    '13. Regular Expressions',
    'Regular Expressions (java.util.regex)',
    'java.util.regex.Pattern and Matcher validate formats (emails, GSTIN, dates) and extract structured tokens from text (like invoice numbers or totals from OCR text).',
    [
      'Compile Pattern once (static final Pattern) instead of calling String.matches() in loops.',
      'Use capturing groups (...) or named groups (?<num>...) to extract substrings.',
      'matcher.find() scans for substrings; matcher.matches() checks the entire string.',
    ],
    `import java.util.regex.*;

public class RegexDemo {
    private static final Pattern INV_PATTERN = Pattern.compile("Invoice\\s*#:\\s*([A-Za-z0-9-]+)");

    public static void main(String[] args) {
        Matcher m = INV_PATTERN.matcher("Tax Receipt | Invoice #: INV-2026-1801 | Paid");
        if (m.find()) {
            System.out.println("Extracted Invoice #: " + m.group(1));
        }
    }
}`,
    'Extracted Invoice #: INV-2026-1801',
  ],
]

const L12: TopicTuple[] = [
  [
    '1. Java Memory Model',
    'Java Memory Model (JMM)',
    'The Java Memory Model (JSR-133) defines how threads interact through main memory and CPU caches, specifying visibility, atomicity, and instruction reordering rules so concurrent code behaves predictably across all CPU architectures.',
    [
      'Without synchronization, CPU cores may cache variables locally and reorder instructions.',
      'JMM defines happens-before rules using volatile, synchronized, final, and Locks.',
      '64-bit long/double reads/writes without volatile are guaranteed atomic on 64-bit JVMs, use volatile for visibility.',
    ],
    `public class JmmDemo {
    private static volatile boolean ready = false;
    private static int value = 0;

    public static void main(String[] args) throws InterruptedException {
        Thread reader = new Thread(() -> {
            while (!ready) Thread.onSpinWait();
            System.out.println("Visible value: " + value);
        });
        reader.start();
        value = 42;
        ready = true; // volatile write flushes 'value = 42' to main memory
        reader.join();
    }
}`,
    'Visible value: 42',
  ],
  [
    '2. Happens-Before Relationship',
    'Happens-Before Relationship',
    'A happens-before edge guarantees that all memory writes performed by action A are visible to action B across threads. Key rules: program order within a thread, monitor unlock -> lock, volatile write -> read, thread.start(), and thread.join().',
    [
      'Transitive: if A happens-before B and B happens-before C, then A happens-before C.',
      'final fields initialized in a constructor are safely visible once the constructor finishes (if "this" doesn\'t escape).',
      'Foundation for lock-free concurrent correctness.',
    ],
    `public class HappensBeforeDemo {
    static int payload = 0;

    public static void main(String[] args) throws InterruptedException {
        payload = 99; // happens-before t.start()
        Thread t = new Thread(() -> System.out.println("Thread sees payload=" + payload));
        t.start();
        t.join();
    }
}`,
    'Thread sees payload=99',
  ],
  [
    '3. Volatile Keyword',
    'volatile Keyword',
    'volatile guarantees (1) visibility—reads/writes bypass CPU caches and go straight to main memory—and (2) ordering—prevents compiler/CPU reordering around the volatile access. However, volatile does NOT make compound actions like count++ atomic.',
    [
      'Ideal for status flags (volatile boolean shutdown) and double-checked locking singletons.',
      'Cheaper than synchronized because it never blocks threads.',
      'Use AtomicInteger for atomic increments.',
    ],
    `public class VolatileFlagDemo {
    private static volatile boolean active = true;

    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            while (active) { /* polling cleanly */ }
            System.out.println("Stopped cleanly via volatile flag");
        });
        t.start();
        Thread.sleep(20);
        active = false;
        t.join();
    }
}`,
    'Stopped cleanly via volatile flag',
  ],
  [
    '4. ThreadLocal',
    'ThreadLocal<T>',
    'ThreadLocal<T> gives each thread its own isolated variable copy—commonly used for per-request correlation IDs, tenant context, or security context.',
    [
      'CRITICAL: In thread pools (Tomcat), ALWAYS call threadLocal.remove() in a finally block to prevent memory leaks and cross-request data leakage!',
      'Each Thread stores a ThreadLocalMap internally.',
      'Java 21+ ScopedValue offers a cleaner immutable alternative for virtual threads.',
    ],
    `public class ThreadLocalDemo {
    private static final ThreadLocal<String> TRACE_ID = new ThreadLocal<>();

    public static void main(String[] args) {
        TRACE_ID.set("REQ-2026-99");
        try {
            System.out.println("Handling request: " + TRACE_ID.get());
        } finally {
            TRACE_ID.remove(); // Prevent thread-pool memory leak
        }
    }
}`,
    'Handling request: REQ-2026-99',
  ],
  [
    '5. ForkJoinPool',
    'ForkJoinPool',
    'ForkJoinPool is a specialized thread pool for divide-and-conquer CPU-bound tasks (RecursiveTask<V> and RecursiveAction). It powers Java parallel streams and CompletableFuture.supplyAsync().',
    [
      'Splits large tasks recursively (fork()) until small enough to compute directly, then merges results (join()).',
      'Default parallelism = Runtime.getRuntime().availableProcessors() - 1.',
      'Avoid blocking I/O inside ForkJoinPool.commonPool().',
    ],
    `import java.util.concurrent.*;

public class ForkJoinDemo extends RecursiveTask<Integer> {
    private final int start, end;
    ForkJoinDemo(int s, int e) { start = s; end = e; }

    @Override
    protected Integer compute() {
        if (end - start <= 5) {
            int sum = 0;
            for (int i = start; i <= end; i++) sum += i;
            return sum;
        }
        int mid = (start + end) / 2;
        var left = new ForkJoinDemo(start, mid);
        var right = new ForkJoinDemo(mid + 1, end);
        left.fork();
        return right.compute() + left.join();
    }

    public static void main(String[] args) {
        System.out.println("Sum 1..10: " + ForkJoinPool.commonPool().invoke(new ForkJoinDemo(1, 10)));
    }
}`,
    'Sum 1..10: 55',
  ],
  [
    '6. Work Stealing',
    'Work-Stealing Algorithm',
    'Each worker thread in ForkJoinPool owns a double-ended queue (deque). A worker pushes/pops its own subtasks from the head (LIFO, cache-warm), while idle threads steal tasks from the tail (FIFO) of busy threads\' deques.',
    [
      'Maximizes CPU core utilization with minimal lock contention.',
      'Head vs tail access avoids threads fighting over the same end of the deque.',
      'Also available via Executors.newWorkStealingPool().',
    ],
    `import java.util.concurrent.*;

public class WorkStealingDemo {
    public static void main(String[] args) throws Exception {
        try (ExecutorService pool = Executors.newWorkStealingPool()) {
            Future<String> f = pool.submit(() -> "Completed via work-stealing pool");
            System.out.println(f.get());
        }
    }
}`,
    'Completed via work-stealing pool',
  ],
  [
    '7. Virtual Threads',
    'Virtual Threads (Java 21)',
    'Virtual Threads (Project Loom) are lightweight, JVM-managed threads scheduled M:N onto a small pool of OS carrier threads. When a virtual thread blocks on I/O (HTTP, SQL), the JVM unmounts it in nanoseconds so the carrier thread runs other virtual threads.',
    [
      'Create with Executors.newVirtualThreadPerTaskExecutor() or Thread.startVirtualThread(...).',
      'Never pool virtual threads—create a fresh virtual thread per task.',
      'Enables simple synchronous code to achieve reactive-level concurrency.',
    ],
    `import java.util.concurrent.*;

public class VirtualThreadsDemo {
    public static void main(String[] args) throws Exception {
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            Future<String> res = executor.submit(() -> "Is virtual? " + Thread.currentThread().isVirtual());
            System.out.println(res.get());
        }
    }
}`,
    'Is virtual? true',
  ],
  [
    '8. Structured Concurrency',
    'Structured Concurrency (Java 21+)',
    'Structured Concurrency treats a set of concurrent subtasks spawned within a scope as a single atomic unit of work. If one subtask fails, sibling subtasks are cancelled automatically—preventing thread leaks and orphaned work.',
    [
      'Uses StructuredTaskScope.ShutdownOnFailure / ShutdownOnSuccess.',
      'Task lifetimes stay strictly bounded within a try-with-resources block.',
      'Ideal for aggregating parallel microservice responses.',
    ],
    `import java.util.concurrent.*;

public class StructuredConcurrencyConcept {
    public static void main(String[] args) throws Exception {
        // Demonstrates parallel fan-out with unified error/lifecycle scope
        var f1 = CompletableFuture.supplyAsync(() -> "Outlet#7");
        var f2 = CompletableFuture.supplyAsync(() -> "Balance:Rs.400");
        CompletableFuture.allOf(f1, f2).join();
        System.out.println(f1.get() + " | " + f2.get());
    }
}`,
    'Outlet#7 | Balance:Rs.400',
  ],
  [
    '9. Garbage Collection Internals',
    'Garbage Collection Internals',
    'Modern JVMs use generational collection, card tables/remembered sets (tracking Old->Young pointers), SafePoints (pausing threads briefly at consistent states), and Tri-Color Marking (White=unvisited, Grey=queued, Black=scanned) for concurrent collection.',
    [
      'Weak Generational Hypothesis: ~90% of objects die shortly after allocation.',
      'ZGC uses colored pointers and load barriers to compact memory concurrently with <1ms pauses.',
      'G1GC splits the Heap into ~2048 equal-sized regions.',
    ],
    `public class GcInternalsDemo {
    public static void main(String[] args) {
        long before = Runtime.getRuntime().freeMemory();
        for (int i = 0; i < 10_000; i++) {
            String s = "temp-" + i; // Short-lived Eden allocations
        }
        System.out.println("Young objects allocated cleanly; free bytes=" + before);
    }
}`,
    'Young objects allocated cleanly; free bytes=260046848',
  ],
  [
    '10. JVM Tuning',
    'JVM Tuning',
    'Production JVM tuning configures deterministic Heap sizing (-Xms == -Xmx), selects the right GC (-XX:+UseG1GC or -XX:+UseZGC), enables crash diagnostics (-XX:+HeapDumpOnOutOfMemoryError), and sets container-aware limits (-XX:MaxRAMPercentage=75.0).',
    [
      'Set -Xms and -Xmx equal in containers so the JVM doesn\'t waste cycles resizing Heap.',
      'Always enable -XX:+HeapDumpOnOutOfMemoryError for post-mortem analysis.',
      'Use -Xlog:gc* to inspect pause percentiles and allocation rates.',
    ],
    `public class JvmTuningInfo {
    public static void main(String[] args) {
        String recommended = "java -Xms1g -Xmx1g -XX:+UseG1GC -XX:+HeapDumpOnOutOfMemoryError -jar app.jar";
        System.out.println("Prod Command: " + recommended);
    }
}`,
    'Prod Command: java -Xms1g -Xmx1g -XX:+UseG1GC -XX:+HeapDumpOnOutOfMemoryError -jar app.jar',
  ],
  [
    '11. Class Loading Internals',
    'Class Loading Internals',
    'Class loading executes in 3 stages: (1) Loading (reads .class bytes), (2) Linking—Verification (bytecode safety), Preparation (allocates static fields with default 0/null), Resolution (symbolic -> direct references), and (3) Initialization (runs static initializers).',
    [
      'Static fields get 0/null in Preparation and actual values in Initialization.',
      'Parent Delegation checks Bootstrap -> Platform -> App before loading locally.',
      'A class is uniquely identified at runtime by (FullyQualifiedName + ClassLoader).',
    ],
    `public class ClassInitOrder {
    static int x = initX();
    static { System.out.println("2. Static block ran, x=" + x); }
    static int initX() { System.out.println("1. Static field initialized"); return 10; }

    public static void main(String[] args) {
        System.out.println("3. main() started");
    }
}`,
    '1. Static field initialized\n2. Static block ran, x=10\n3. main() started',
  ],
  [
    '12. Custom ClassLoader',
    'Custom ClassLoader',
    'Extending java.lang.ClassLoader and overriding findClass(String name) allows loading .class bytecode dynamically from encrypted files, plugins, or remote storage via defineClass().',
    [
      'Follows parent delegation automatically if you override findClass() instead of loadClass().',
      'Used by Tomcat, OSGi, and hot-reload developer tools.',
      'Enables isolating plugin dependencies.',
    ],
    `public class CustomClassLoaderDemo extends ClassLoader {
    @Override
    protected Class<?> findClass(String name) throws ClassNotFoundException {
        // Read byte[] from custom source, then call defineClass(name, bytes, 0, bytes.length)
        throw new ClassNotFoundException(name);
    }

    public static void main(String[] args) {
        var loader = new CustomClassLoaderDemo();
        System.out.println("Parent loader: " + loader.getParent().getClass().getSimpleName());
    }
}`,
    'Parent loader: AppClassLoader',
  ],
  [
    '13. Advanced Generics',
    'Advanced Generics (Recursive Bounds & Type Tokens)',
    'Advanced generics solve real library problems using Recursive Type Bounds (<T extends Comparable<T>>) for fluent self-referential APIs and Super Type Tokens (anonymous subclass capturing generic type arguments at runtime despite erasure).',
    [
      'Spring\'s ParameterizedTypeReference<List<InvoiceDto>> uses Super Type Tokens.',
      'Recursive bounds ensure compareTo/builders return the exact concrete subtype.',
      'Follow PECS consistently.',
    ],
    `import java.lang.reflect.*;
import java.util.List;

abstract class TypeToken<T> {
    Type getType() {
        return ((ParameterizedType) getClass().getGenericSuperclass()).getActualTypeArguments()[0];
    }
}

public class AdvancedGenericsDemo {
    public static void main(String[] args) {
        var token = new TypeToken<List<String>>() {};
        System.out.println("Captured generic type: " + token.getType());
    }
}`,
    'Captured generic type: java.util.List<java.lang.String>',
  ],
  [
    '14. Advanced Reflection',
    'Advanced Reflection & MethodHandles',
    'java.lang.invoke.MethodHandles provides a strongly-typed, JVM-optimizable alternative to traditional Reflection. MethodHandles.Lookup checks access once at lookup time instead of on every invocation.',
    [
      'Powers invokedynamic for Java lambdas and string concatenation.',
      'VarHandle (Java 9+) provides safe atomic memory ordering operations replacing sun.misc.Unsafe.',
      'Faster than Method.invoke() when invoked repeatedly.',
    ],
    `import java.lang.invoke.*;

public class MethodHandleDemo {
    public String upper(String s) { return s.toUpperCase(); }

    public static void main(String[] args) throws Throwable {
        MethodHandles.Lookup lookup = MethodHandles.lookup();
        MethodHandle mh = lookup.findVirtual(MethodHandleDemo.class, "upper",
                MethodType.methodType(String.class, String.class));
        String out = (String) mh.invokeExact(new MethodHandleDemo(), "java21");
        System.out.println("MethodHandle result: " + out);
    }
}`,
    'MethodHandle result: JAVA21',
  ],
  [
    '15. Performance Optimization',
    'Java Performance Optimization',
    'High-performance Java eliminates unnecessary allocations, avoids N+1 SQL queries, uses primitive streams/arrays in hot paths, pools DB connections (HikariCP), caches hot reads (Redis/Caffeine), and benchmarks changes with JMH.',
    [
      'Pre-size collections (new ArrayList<>(expectedSize)) when size is known.',
      'Use StringBuilder in loops and compile Regex Patterns once.',
      'Always profile before and after with JFR or JMH.',
    ],
    `import java.util.*;

public class PerfOptimizationDemo {
    public static void main(String[] args) {
        int n = 1000;
        List<Integer> preSized = new ArrayList<>(n); // Zero array resizes
        for (int i = 0; i < n; i++) preSized.add(i);
        System.out.println("Pre-sized list populated: " + preSized.size());
    }
}`,
    'Pre-sized list populated: 1000',
  ],
  [
    '16. Java Design Patterns',
    'Java Design Patterns (Creational, Structural, Behavioral)',
    'GoF Design Patterns provide proven architectures: Creational (Singleton, Factory, Builder, Prototype), Structural (Adapter, Decorator, Proxy), and Behavioral (Observer, Strategy, Template Method). Mastering these makes Spring Boot, JDK I/O, and enterprise codebases easy to understand.',
    [
      'Creational: Singleton (1 instance), Factory (creates subtypes), Builder (fluent step-by-step construction), Prototype (cloning).',
      'Structural: Adapter (incompatible interface bridge), Decorator (wraps & adds behavior, like BufferedReader), Proxy (controls access/logging, like Spring @Transactional AOP).',
      'Behavioral: Observer (event listeners), Strategy (swappable algorithms via interface), Template Method (skeleton steps in abstract class).',
    ],
    `// Example combining Singleton, Factory, Builder, Strategy & Decorator concepts:
interface PaymentStrategy { String pay(double amt); }

public class DesignPatternsDemo {
    // 1. Thread-safe Enum Singleton
    enum AppConfig { INSTANCE; String currency = "INR"; }

    // 2. Builder Pattern
    static class Invoice {
        final String no; final double amt;
        private Invoice(String n, double a) { no = n; amt = a; }
        static class Builder {
            private String no; private double amt;
            Builder no(String n) { no = n; return this; }
            Builder amt(double a) { amt = a; return this; }
            Invoice build() { return new Invoice(no, amt); }
        }
    }

    // 3. Factory Pattern
    static PaymentStrategy getStrategy(String mode) {
        return switch (mode) {
            case "UPI" -> amt -> "Paid " + AppConfig.INSTANCE.currency + " " + amt + " via UPI";
            default    -> amt -> "Paid " + AppConfig.INSTANCE.currency + " " + amt + " via NEFT";
        };
    }

    public static void main(String[] args) {
        Invoice inv = new Invoice.Builder().no("INV-28").amt(250.0).build();
        System.out.println(inv.no + ": " + getStrategy("UPI").pay(inv.amt));
    }
}`,
    'INV-28: Paid INR 250.0 via UPI',
    ['Creational (4)', 'Structural (3)', 'Behavioral (3)'],
  ],
]

export const JAVA_L9_TO_L12 = [
  ...buildJavaLevel(9, 'Level 9: File Handling and I/O', 'Production', L9),
  ...buildJavaLevel(10, 'Level 10: JVM and Memory Management', 'Production', L10),
  ...buildJavaLevel(11, 'Level 11: Advanced Java Concepts', 'Production', L11),
  ...buildJavaLevel(12, 'Level 12: Java Pro-Level Concepts', 'Production', L12),
]
