import { buildJavaLevel, type TopicTuple } from './shared'

const L1: TopicTuple[] = [
  [
    '1. Introduction to Java',
    'Introduction to Java',
    'Java is a high-level, class-based, object-oriented programming language created by James Gosling at Sun Microsystems (1995) and now maintained by Oracle. Its core design goal is "Write Once, Run Anywhere" (WORA): Java source code compiles into platform-neutral bytecode (.class) that executes on any operating system with a Java Virtual Machine (JVM).',
    [
      'Platform-independent via bytecode (.class) executed by the JVM.',
      'Statically typed and memory-safe (no direct pointer arithmetic, automatic Garbage Collection).',
      'Widely used in enterprise backends (Spring Boot), Android apps, banking systems, and cloud microservices.',
    ],
    `public class IntroductionDemo {
    public static void main(String[] args) {
        String language = "Java";
        int version = 21;
        System.out.println("Welcome to " + language + " " + version + "!");
    }
}`,
    'Welcome to Java 21!',
  ],
  [
    '2. Features of Java',
    'Features of Java',
    'Java is known for a balanced combination of safety, portability, and performance: Simple (familiar C-like syntax without pointers), Object-Oriented, Platform Independent, Robust (strong typing + exception handling + GC), Secure (bytecode verifier + no raw memory access), Multithreaded, and High Performance via Just-In-Time (JIT) compilation.',
    [
      'Simple & Object-Oriented: everything is modeled inside classes and objects.',
      'Robust & Secure: compile-time type checks + runtime bytecode verification prevent buffer overflows.',
      'Multithreaded & High Performance: built-in concurrency + JIT compiles hot bytecode to native CPU instructions.',
    ],
    `public class JavaFeaturesDemo {
    public static void main(String[] args) {
        System.out.println("OS Name    : " + System.getProperty("os.name"));
        System.out.println("Java Ver   : " + System.getProperty("java.version"));
        System.out.println("CPU Cores  : " + Runtime.getRuntime().availableProcessors());
    }
}`,
    'OS Name    : Windows 11\nJava Ver   : 21.0.5\nCPU Cores  : 8',
  ],
  [
    '3. JDK, JRE and JVM',
    'JDK, JRE and JVM',
    'JVM (Java Virtual Machine) is the abstract execution engine that loads and runs .class bytecode. JRE (Java Runtime Environment) bundles the JVM with the standard class libraries needed to run Java apps. JDK (Java Development Kit) is the full developer toolkit containing the JRE plus tools like javac (compiler), jar (packager), and jdb (debugger).',
    [
      'JDK = JRE + Development Tools (javac, jar, javadoc, jdb).',
      'JRE = JVM + Core Runtime Libraries (java.lang, java.util, etc.).',
      'JVM is platform-specific (Windows JVM vs Linux JVM), making .class bytecode platform-independent.',
    ],
    `public class JdkJreJvmDemo {
    public static void main(String[] args) {
        // Compiled by JDK (javac), executed by JVM inside JRE
        String runtime = System.getProperty("java.runtime.name");
        String vm = System.getProperty("java.vm.name");
        System.out.println("Runtime: " + runtime);
        System.out.println("VM     : " + vm);
    }
}`,
    'Runtime: OpenJDK Runtime Environment\nVM     : OpenJDK 64-Bit Server VM',
  ],
  [
    '4. Java Architecture',
    'Java Architecture',
    'Java combines compilation and interpretation. First, javac compiles .java source files into .class bytecode. At runtime, the JVM ClassLoader loads the bytecode, the Bytecode Verifier checks memory/type safety, and the Execution Engine runs it using both an Interpreter and a JIT (Just-In-Time) compiler that optimizes frequently executed methods into native machine code.',
    [
      'Compile Time: Hello.java --(javac)--> Hello.class (bytecode).',
      'Load Time: ClassLoader -> Bytecode Verifier -> Runtime Data Areas.',
      'Execution: Interpreter starts fast; JIT compiles hot loops to native CPU code.',
    ],
    `public class ArchitectureFlow {
    static int square(int n) {
        return n * n; // Hot method gets JIT-compiled to native code
    }

    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 5; i++) {
            sum += square(i);
        }
        System.out.println("Sum of squares: " + sum);
    }
}`,
    'Sum of squares: 55',
  ],
  [
    '5. Installing JDK',
    'Installing JDK',
    'To develop in Java, install an LTS JDK distribution (Java 17 or Java 21 from Adoptium Temurin or Oracle), set the JAVA_HOME environment variable to the JDK root folder, and add %JAVA_HOME%\\bin to your system PATH so javac and java run from any terminal.',
    [
      'Always prefer Long-Term Support (LTS) versions: Java 17 or Java 21.',
      'Set JAVA_HOME = C:\\Program Files\\Eclipse Adoptium\\jdk-21...',
      'Verify setup by running java -version and javac -version in PowerShell/Terminal.',
    ],
    `public class VerifyJdk {
    public static void main(String[] args) {
        System.out.println("JAVA_HOME = " + System.getenv("JAVA_HOME"));
        System.out.println("Java Version = " + Runtime.version());
    }
}`,
    'JAVA_HOME = C:\\Program Files\\Java\\jdk-21\nJava Version = 21.0.5',
  ],
  [
    '6. First Java Program',
    'First Java Program',
    'Every standalone Java application begins execution at the public static void main(String[] args) method. The file name must exactly match the public class name (e.g., HelloWorld.java for public class HelloWorld).',
    [
      'public: JVM can invoke main() from outside the class.',
      'static: JVM calls main() without creating an object of the class first.',
      'String[] args: receives command-line arguments passed at startup.',
    ],
    `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        if (args.length > 0) {
            System.out.println("First arg: " + args[0]);
        }
    }
}`,
    'Hello, World!',
  ],
  [
    '7. Java Program Structure',
    'Java Program Structure',
    'A well-structured Java source file has a strict top-to-bottom layout: (1) package declaration, (2) import statements, (3) class or interface declaration, and inside the class: (4) fields/constants, (5) constructors, and (6) methods.',
    [
      'package statement (if present) must be the very first non-comment statement.',
      'java.lang package (String, System, Math) is imported automatically.',
      'Only one public top-level class is allowed per .java file.',
    ],
    `package com.sstech.basics;

import java.time.LocalDate;

public class ProgramStructure {
    private static final String APP_NAME = "SS Tech";

    public static void main(String[] args) {
        System.out.println(APP_NAME + " started on " + LocalDate.now());
    }
}`,
    'SS Tech started on 2026-12-17',
  ],
  [
    '8. Variables',
    'Variables in Java',
    'A variable is a named storage location in memory with a specific type. Java has three kinds of variables: Local variables (declared inside methods, must be initialized before use), Instance variables (belong to each object), and Static variables (shared across all instances of a class).',
    [
      'Local variables have no default value and live on the Stack.',
      'Instance variables live on the Heap and receive default values (0, false, null).',
      'Static variables live in Method Area/Metaspace and are shared class-wide.',
    ],
    `public class VariablesDemo {
    static String company = "SS Tech"; // static variable
    int employeeId = 101;              // instance variable

    public static void main(String[] args) {
        int localBonus = 5000;         // local variable (must be initialized)
        VariablesDemo emp = new VariablesDemo();
        System.out.println(company + " | ID=" + emp.employeeId + " | Bonus=" + localBonus);
    }
}`,
    'SS Tech | ID=101 | Bonus=5000',
  ],
  [
    '9. Data Types',
    'Data Types in Java',
    'Java is a statically and strongly typed language: every variable must have a declared type checked at compile time. Data types are split into two categories: Primitive types (8 built-in value types) and Non-Primitive / Reference types (classes, arrays, interfaces, enums).',
    [
      'Static typing catches invalid assignments before the program even runs.',
      'Primitives hold raw values directly in memory.',
      'Reference variables hold memory addresses pointing to objects on the Heap.',
    ],
    `public class DataTypesDemo {
    public static void main(String[] args) {
        int quantity = 3;
        double unitPrice = 25.50;
        boolean verified = true;
        String itemName = "Sesame Burger Bun";

        System.out.println(itemName + " x" + quantity + " = Rs." + (quantity * unitPrice) + " | Verified=" + verified);
    }
}`,
    'Sesame Burger Bun x3 = Rs.76.5 | Verified=true',
  ],
  [
    '10. Primitive Data Types',
    'Primitive Data Types',
    'Java defines 8 primitive types with fixed sizes across all platforms: byte (8-bit, -128..127), short (16-bit), int (32-bit, default integer), long (64-bit, suffix L), float (32-bit IEEE 754, suffix f), double (64-bit, default decimal), char (16-bit unsigned Unicode), and boolean (true/false).',
    [
      'Use int or long for whole numbers; avoid float/double for exact currency (use BigDecimal).',
      'Underscores in numeric literals (1_000_000) improve readability.',
      'char stores a single UTF-16 character in single quotes (\'A\').',
    ],
    `public class PrimitivesDemo {
    public static void main(String[] args) {
        byte b = 120;
        short s = 30_000;
        int i = 1_500_000;
        long l = 9_000_000_000L;
        float f = 12.5f;
        double d = 99.95;
        char grade = 'A';
        boolean active = true;

        System.out.printf("b=%d, s=%d, i=%d, l=%d, f=%.1f, d=%.2f, c=%c, active=%b%n",
                b, s, i, l, f, d, grade, active);
    }
}`,
    'b=120, s=30000, i=1500000, l=9000000000, f=12.5, d=99.95, c=A, active=true',
  ],
  [
    '11. Non-Primitive Data Types',
    'Non-Primitive (Reference) Data Types',
    'Non-primitive types include String, Arrays, Classes, Interfaces, and Enums. Unlike primitives, reference variables store memory addresses pointing to Heap objects, default to null when uninitialized as fields, and expose methods.',
    [
      'Can be null (calling a method on null throws NullPointerException).',
      'Passed by copying the reference address.',
      'All reference types ultimately inherit from java.lang.Object.',
    ],
    `public class NonPrimitiveDemo {
    public static void main(String[] args) {
        String vendor = "Nndi Dairy";
        int[] prices = {20, 25, 30};
        System.out.println("Vendor: " + vendor.toUpperCase());
        System.out.println("Price count: " + prices.length + ", First: " + prices[0]);
    }
}`,
    'Vendor: NNDI DAIRY\nPrice count: 3, First: 20',
  ],
  [
    '12. Type Casting',
    'Type Casting',
    'Type casting converts a value from one data type to another. Widening (implicit) converts a smaller type to a larger type automatically with no data loss. Narrowing (explicit) converts a larger type to a smaller type using (targetType) and may truncate decimals or overflow.',
    [
      'Widening order: byte -> short -> int -> long -> float -> double.',
      'Narrowing requires explicit cast: int x = (int) 9.99; (truncates to 9).',
      'In expressions, byte/short/char are automatically promoted to int.',
    ],
    `public class TypeCastingDemo {
    public static void main(String[] args) {
        int whole = 42;
        double widened = whole;         // Implicit widening: 42 -> 42.0

        double invoiceAmt = 199.85;
        int roundedDown = (int) invoiceAmt; // Explicit narrowing: 199.85 -> 199

        System.out.println("Widened: " + widened);
        System.out.println("Narrowed: " + roundedDown);
    }
}`,
    'Widened: 42.0\nNarrowed: 199',
  ],
  [
    '13. Operators',
    'Operators in Java',
    'Java provides Arithmetic (+, -, *, /, %), Unary (++, --, !), Relational (==, !=, >, <, >=, <=), Logical (&&, ||), Bitwise (&, |, ^, <<, >>), Assignment (+=, -=), and Ternary (cond ? a : b) operators with well-defined precedence.',
    [
      '&& and || use short-circuit evaluation (right side is skipped if result is already known).',
      'Integer division (5 / 2) yields 2; cast one operand to double for 2.5.',
      'Ternary operator is a concise expression replacement for simple if-else.',
    ],
    `public class OperatorsDemo {
    public static void main(String[] args) {
        int a = 15, b = 4;
        System.out.println("Div: " + (a / b) + ", Mod: " + (a % b));
        String status = (a > 10 && b > 0) ? "Valid" : "Invalid";
        System.out.println("Status: " + status);
    }
}`,
    'Div: 3, Mod: 3\nStatus: Valid',
  ],
  [
    '14. User Input (Scanner)',
    'User Input (Scanner)',
    'java.util.Scanner parses primitive types and strings from System.in (keyboard), files, or strings using methods like next(), nextLine(), nextInt(), and nextDouble().',
    [
      'Always call nextLine() to consume the leftover newline after nextInt()/nextDouble() before reading a full line.',
      'Check hasNextInt() before nextInt() to avoid InputMismatchException.',
      'Wrap Scanner in try-with-resources when reading files/streams.',
    ],
    `import java.util.Scanner;

public class ScannerDemo {
    public static void main(String[] args) {
        String simulatedInput = "INV-101\\n3\\n25.50";
        try (Scanner sc = new Scanner(simulatedInput)) {
            String voucher = sc.nextLine();
            int qty = sc.nextInt();
            double rate = sc.nextDouble();
            System.out.println(voucher + " Total = Rs." + (qty * rate));
        }
    }
}`,
    'INV-101 Total = Rs.76.5',
  ],
  [
    '15. Conditional Statements',
    'Conditional Statements (if, if-else, else-if, switch)',
    'Conditional statements branch program execution based on boolean conditions or discrete values using if, if-else, else-if ladders, and switch.',
    [
      'if-else handles binary decisions; else-if checks mutually exclusive ranges in order.',
      'switch works with byte, short, int, char, String, and enum.',
      'Modern switch arrow syntax (->) eliminates accidental fall-through.',
    ],
    `public class ConditionalsDemo {
    public static void main(String[] args) {
        int marks = 84;
        String grade;
        if (marks >= 90) grade = "A";
        else if (marks >= 75) grade = "B";
        else grade = "C";

        switch (grade) {
            case "A" -> System.out.println("Distinction");
            case "B" -> System.out.println("First Class (Grade B)");
            default  -> System.out.println("Pass");
        }
    }
}`,
    'First Class (Grade B)',
  ],
  [
    '16. Loops (for, while, do-while)',
    'Loops (for, while, do-while)',
    'Loops repeat code blocks until a condition becomes false. Use for when iteration count is known, while when checking a condition before each iteration, and do-while when the body must execute at least once.',
    [
      'Enhanced for-each loop (for (int x : arr)) avoids index off-by-one errors.',
      'while may run 0 times if condition is initially false.',
      'do-while always runs at least 1 time because condition is checked at the end.',
    ],
    `public class LoopsDemo {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            System.out.print("for:" + i + " ");
        }
        int w = 1;
        while (w <= 2) {
            System.out.print("while:" + w++ + " ");
        }
        int d = 1;
        do {
            System.out.print("do:" + d++);
        } while (d <= 1);
    }
}`,
    'for:1 for:2 for:3 while:1 while:2 do:1',
  ],
  [
    '17. Break and Continue',
    'Break and Continue',
    'break immediately terminates the innermost enclosing loop or switch statement. continue skips the remaining body of the current iteration and jumps straight to the next loop condition/increment.',
    [
      'Use break for early exit once a search item is found.',
      'Use continue to skip invalid or unwanted records cleanly.',
      'Labeled break/continue (outer: for...) can exit outer nested loops.',
    ],
    `public class BreakContinueDemo {
    public static void main(String[] args) {
        for (int i = 1; i <= 6; i++) {
            if (i == 3) continue; // skip 3
            if (i == 5) break;    // stop before 5
            System.out.print(i + " ");
        }
    }
}`,
    '1 2 4',
  ],
  [
    '18. Nested Loops',
    'Nested Loops',
    'A nested loop is a loop placed inside the body of another loop. For each iteration of the outer loop, the inner loop runs completely from start to finish.',
    [
      'Total inner executions = outerIterations * innerIterations.',
      'Commonly used for 2D matrices, multiplication tables, and pattern printing.',
      'Watch O(n^2) complexity when processing large collections.',
    ],
    `public class NestedLoopsDemo {
    public static void main(String[] args) {
        for (int row = 1; row <= 3; row++) {
            for (int col = 1; col <= row; col++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}`,
    '*\n* *\n* * *',
  ],
  [
    '19. Arrays',
    'Arrays in Java',
    'An array is a fixed-size, homogeneous data structure storing elements in contiguous memory locations, giving O(1) random access by zero-based index.',
    [
      'Size is immutable once created (arr.length is a field, not a method).',
      'Out-of-bounds access throws ArrayIndexOutOfBoundsException.',
      'Use java.util.Arrays (sort, binarySearch, copyOf, toString) for common operations.',
    ],
    `import java.util.Arrays;

public class ArraysDemo {
    public static void main(String[] args) {
        int[] amounts = {450, 120, 300};
        Arrays.sort(amounts);
        System.out.println("Sorted: " + Arrays.toString(amounts));
        System.out.println("Min: " + amounts[0] + ", Max: " + amounts[amounts.length - 1]);
    }
}`,
    'Sorted: [120, 300, 450]\nMin: 120, Max: 450',
  ],
  [
    '20. Multidimensional Arrays',
    'Multidimensional Arrays',
    'A 2D array in Java is an array of arrays (int[][] matrix), used to represent tables, grids, or matrices. Java also supports jagged arrays where each row can have a different length.',
    [
      'Access elements as matrix[row][col].',
      'matrix.length gives row count; matrix[r].length gives columns in row r.',
      'Use Arrays.deepToString(matrix) to print 2D arrays cleanly.',
    ],
    `import java.util.Arrays;

public class MatrixDemo {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6}
        };
        System.out.println("Element [1][2]: " + matrix[1][2]);
        System.out.println("Full Grid: " + Arrays.deepToString(matrix));
    }
}`,
    'Element [1][2]: 6\nFull Grid: [[1, 2, 3], [4, 5, 6]]',
  ],
]

const L2: TopicTuple[] = [
  [
    '1. String Introduction',
    'String Introduction',
    'In Java, String (java.lang.String) is an immutable sequence of characters represented as an object, not a primitive. Internally, since Java 9 (Compact Strings), it stores characters as a byte[] with a coder flag (LATIN1 or UTF16) to halve memory usage for ASCII text.',
    [
      'String is final and implements Serializable, Comparable<String>, and CharSequence.',
      'Cannot be subclassed or mutated after creation.',
      'Central to APIs, file paths, JSON, and SQL queries.',
    ],
    `public class StringIntro {
    public static void main(String[] args) {
        String title = "Java Full Stack";
        System.out.println("Length: " + title.length());
        System.out.println("Upper : " + title.toUpperCase());
    }
}`,
    'Length: 15\nUpper : JAVA FULL STACK',
  ],
  [
    '2. String Creation',
    'String Creation',
    'Strings can be created in two ways: (1) String literals (String s = "Java";) which reuse objects in the String Constant Pool, or (2) the new keyword (new String("Java")) which always forces a new object allocation on the Heap.',
    [
      'Always prefer string literals over new String(...) to save Heap memory.',
      'new String(char[]) or new String(byte[], StandardCharsets.UTF_8) converts raw arrays.',
      'String.valueOf(num) safely converts primitives/objects to String.',
    ],
    `public class StringCreation {
    public static void main(String[] args) {
        String literal = "Java";
        String heapObj = new String("Java");
        System.out.println("Same ref? " + (literal == heapObj));
        System.out.println("Same value? " + literal.equals(heapObj));
    }
}`,
    'Same ref? false\nSame value? true',
  ],
  [
    '3. String Constant Pool',
    'String Constant Pool',
    'The String Constant Pool (SCP) is a special hash-table area inside Heap memory where the JVM stores unique string literals. When two literals have identical text, both variables point to the exact same pooled String object.',
    [
      'Calling s.intern() returns the pooled canonical reference for any Heap string.',
      'Compile-time constant concatenation ("Ja" + "va") is also pooled.',
      'Runtime concatenation (s1 + s2) creates a new Heap String.',
    ],
    `public class StringPoolDemo {
    public static void main(String[] args) {
        String a = "VendorConnect";
        String b = "VendorConnect";
        String c = new String("VendorConnect").intern();
        System.out.println("a == b : " + (a == b));
        System.out.println("a == c : " + (a == c));
    }
}`,
    'a == b : true\na == c : true',
  ],
  [
    '4. String Immutability',
    'String Immutability',
    'String immutability means once a String object is created, its internal character array cannot be modified. Methods like concat(), replace(), or toUpperCase() always return a brand-new String object.',
    [
      'Security: database URLs, class names, and tokens cannot be altered after validation.',
      'Thread-safety: multiple threads can share Strings without synchronization.',
      'HashCode caching: String caches its hashCode once, making HashMap lookups fast.',
    ],
    `public class StringImmutability {
    public static void main(String[] args) {
        String original = "Java";
        String modified = original.concat(" 21");
        System.out.println("Original: " + original);
        System.out.println("Modified: " + modified);
    }
}`,
    'Original: Java\nModified: Java 21',
  ],
  [
    '5. String Methods',
    'String Methods',
    'java.lang.String offers rich inspection and transformation methods including length(), charAt(), substring(), split(), trim(), strip(), isBlank(), contains(), startsWith(), replace(), and String.join().',
    [
      'strip() (Java 11+) is Unicode-aware unlike trim().',
      'isBlank() returns true for empty or whitespace-only strings.',
      'substring(start, end) is start-inclusive, end-exclusive.',
    ],
    `public class StringMethodsDemo {
    public static void main(String[] args) {
        String raw = "  INV-2026-1801  ";
        String clean = raw.strip();
        System.out.println("Clean : " + clean);
        System.out.println("Year  : " + clean.substring(4, 8));
        System.out.println("Parts : " + String.join(" | ", clean.split("-")));
    }
}`,
    'Clean : INV-2026-1801\nYear  : 2026\nParts : INV | 2026 | 1801',
  ],
  [
    '6. String Comparison',
    'String Comparison',
    'In Java, == compares object memory references while equals() and equalsIgnoreCase() compare actual character content. Use compareTo() for alphabetical sorting and Objects.equals(a, b) for null-safe equality.',
    [
      'Never use == to compare user input or API strings.',
      'Put constant first ("ACTIVE".equals(status)) or use Objects.equals() to prevent NullPointerException.',
      'compareTo() returns negative, 0, or positive based on Unicode values.',
    ],
    `import java.util.Objects;

public class StringComparisonDemo {
    public static void main(String[] args) {
        String a = "Approved";
        String b = new String("approved");
        System.out.println("equalsIgnoreCase: " + a.equalsIgnoreCase(b));
        System.out.println("Objects.equals  : " + Objects.equals(null, a));
    }
}`,
    'equalsIgnoreCase: true\nObjects.equals  : false',
  ],
  [
    '7. StringBuilder',
    'StringBuilder',
    'StringBuilder is a mutable, non-synchronized character sequence that modifies an internal resizable char/byte buffer in place. It is the standard way to build strings in loops without creating thousands of temporary String objects.',
    [
      'O(n) total time when appending in a loop vs O(n^2) with String +.',
      'Not thread-safe, which makes it faster than StringBuffer for local variables.',
      'Supports fluent chaining: sb.append("A").append("B").reverse().',
    ],
    `public class StringBuilderDemo {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Items: ");
        for (int i = 1; i <= 3; i++) {
            sb.append("SKU-").append(i);
            if (i < 3) sb.append(", ");
        }
        System.out.println(sb.toString());
    }
}`,
    'Items: SKU-1, SKU-2, SKU-3',
  ],
  [
    '8. StringBuffer',
    'StringBuffer',
    'StringBuffer is a mutable, thread-safe character sequence whose public methods (append, insert, delete, reverse) are synchronized, making it safe when a single buffer is shared across multiple threads.',
    [
      'Thread-safe via method-level synchronization.',
      'Slower than StringBuilder in single-threaded code due to lock overhead.',
      'Same API as StringBuilder.',
    ],
    `public class StringBufferDemo {
    public static void main(String[] args) {
        StringBuffer buffer = new StringBuffer("Order");
        buffer.append("-2026").insert(5, "#");
        System.out.println(buffer.toString());
    }
}`,
    'Order#-2026',
  ],
  [
    '9. Methods',
    'Methods in Java',
    'A method is a named block of reusable code defined inside a class that encapsulates a specific operation. Methods accept optional parameters, execute statements, and optionally return a value.',
    [
      'Improves modularity, readability, and testability.',
      'Instance methods operate on an object; static methods belong to the class.',
      'A method signature consists of its name and parameter list.',
    ],
    `public class MethodsDemo {
    static double calculateTotal(int qty, double rate, double taxPct) {
        double base = qty * rate;
        return base + (base * taxPct / 100.0);
    }

    public static void main(String[] args) {
        System.out.println("Invoice Total: Rs." + calculateTotal(4, 50.0, 5.0));
    }
}`,
    'Invoice Total: Rs.210.0',
  ],
  [
    '10. Method Parameters',
    'Method Parameters (Pass-by-Value)',
    'Java is strictly pass-by-value. For primitives, a copy of the value is passed. For objects, a copy of the object reference is passed—so mutating the object\'s fields affects the caller\'s object, but reassigning the parameter variable does not.',
    [
      'Primitives inside a method cannot alter the caller\'s local variable.',
      'Mutating a passed List or StringBuilder IS visible to the caller.',
      'Reassigning param = new Object() only changes the local copy of the reference.',
    ],
    `public class PassByValueDemo {
    static void tryChangePrimitive(int x) { x = 99; }
    static void appendNote(StringBuilder sb) { sb.append(" [Verified]"); }

    public static void main(String[] args) {
        int val = 10;
        tryChangePrimitive(val);
        StringBuilder note = new StringBuilder("Invoice #28");
        appendNote(note);
        System.out.println("val=" + val + " | note=" + note);
    }
}`,
    'val=10 | note=Invoice #28 [Verified]',
  ],
  [
    '11. Return Types',
    'Return Types',
    'Every method declares the type of value it returns (primitive, class, interface, array, or void). When a non-void method executes return, control and the computed value immediately go back to the caller.',
    [
      'void methods do not return a value (can use bare return; for early exit).',
      'All execution paths in a non-void method must return a compatible value or throw.',
      'Overriding methods may return a subtype (covariant return type).',
    ],
    `public class ReturnTypeDemo {
    static String getPaymentStatus(double invoiceAmt, double paidAmt) {
        if (paidAmt <= 0) return "Pending";
        if (paidAmt >= invoiceAmt) return "Paid";
        return "Partially Paid";
    }

    public static void main(String[] args) {
        System.out.println(getPaymentStatus(500.0, 250.0));
    }
}`,
    'Partially Paid',
  ],
  [
    '12. Method Overloading',
    'Method Overloading',
    'Method overloading allows multiple methods in the same class to share the same name as long as their parameter lists differ in number, data type, or parameter order. The compiler resolves which overload to call at compile time.',
    [
      'Differing ONLY by return type causes a compile error.',
      'Supports automatic widening if an exact parameter type match is absent.',
      'Improves API usability (e.g. search(int id) vs search(String code)).',
    ],
    `public class OverloadingDemo {
    static double discount(double price) { return price * 0.90; }
    static double discount(double price, double pct) { return price * (1 - pct / 100.0); }

    public static void main(String[] args) {
        System.out.println("Default 10%: " + discount(1000));
        System.out.println("Custom 25% : " + discount(1000, 25));
    }
}`,
    'Default 10%: 900.0\nCustom 25% : 750.0',
  ],
  [
    '13. Recursion',
    'Recursion',
    'Recursion is a technique where a method calls itself to break a problem into smaller identical subproblems until reaching a terminating base case.',
    [
      'Every recursive method MUST have a base case to avoid StackOverflowError.',
      'Each recursive call pushes a new stack frame onto the thread\'s Call Stack.',
      'Ideal for tree traversal, directory walking, and divide-and-conquer algorithms.',
    ],
    `public class RecursionDemo {
    static long factorial(int n) {
        if (n <= 1) return 1; // Base case
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println("5! = " + factorial(5));
    }
}`,
    '5! = 120',
  ],
  [
    '14. Varargs',
    'Varargs (Variable-Length Arguments)',
    'Varargs (Type... args) lets a method accept zero, one, or many arguments of the specified type. Inside the method, Java treats the varargs parameter as a standard array.',
    [
      'A method can have at most ONE varargs parameter.',
      'The varargs parameter MUST be the last parameter in the signature.',
      'Callers can pass comma-separated values or an existing array.',
    ],
    `public class VarargsDemo {
    static double sumInvoices(double... amounts) {
        double total = 0;
        for (double a : amounts) total += a;
        return total;
    }

    public static void main(String[] args) {
        System.out.println("Sum 0 args: " + sumInvoices());
        System.out.println("Sum 3 args: " + sumInvoices(120.5, 200.0, 79.5));
    }
}`,
    'Sum 0 args: 0.0\nSum 3 args: 400.0',
  ],
]

const L3: TopicTuple[] = [
  [
    '1. Class',
    'Class in Java',
    'A class is a user-defined blueprint from which objects are created. It encapsulates state (fields) and behavior (methods) into a single logical unit.',
    [
      'Declared using the class keyword.',
      'No Heap memory is allocated for instance fields until new instantiates an object.',
      'Models real-world entities such as Vendor, Invoice, and Payment.',
    ],
    `public class Vendor {
    int id;
    String name;

    void printSummary() {
        System.out.println("Vendor #" + id + ": " + name);
    }

    public static void main(String[] args) {
        Vendor v = new Vendor();
        v.id = 1; v.name = "Nndi Dairy";
        v.printSummary();
    }
}`,
    'Vendor #1: Nndi Dairy',
  ],
  [
    '2. Object',
    'Object in Java',
    'An object is a concrete runtime instance of a class allocated on the Heap via the new keyword. Each object has its own independent copy of instance fields, behavior defined by its class, and a unique identity.',
    [
      'Created with ClassName ref = new ClassName();',
      'Multiple objects of the same class have separate instance state.',
      'Automatically reclaimed by Garbage Collection when unreachable.',
    ],
    `public class ObjectDemo {
    String outletName;

    public static void main(String[] args) {
        ObjectDemo o1 = new ObjectDemo();
        o1.outletName = "CK Bangalore";
        ObjectDemo o2 = new ObjectDemo();
        o2.outletName = "E-City";
        System.out.println(o1.outletName + " & " + o2.outletName);
    }
}`,
    'CK Bangalore & E-City',
  ],
  [
    '3. Constructor',
    'Constructor',
    'A constructor is a special initialization block invoked automatically when new creates an object. Its name must match the class name and it has no return type (not even void).',
    [
      'Used to initialize required fields and enforce invariants at creation time.',
      'Cannot be abstract, static, or final.',
      'If you write no constructor, javac generates a public no-arg default constructor.',
    ],
    `public class SkuItem {
    final String code;
    final double rate;

    SkuItem(String code, double rate) {
        this.code = code;
        this.rate = rate;
    }

    public static void main(String[] args) {
        SkuItem bun = new SkuItem("A01", 20.0);
        System.out.println(bun.code + " @ Rs." + bun.rate);
    }
}`,
    'A01 @ Rs.20.0',
  ],
  [
    '4. Default Constructor',
    'Default Constructor',
    'A default constructor is a no-argument constructor—either auto-generated by the compiler when no constructors are declared, or explicitly defined to assign default values.',
    [
      'Once you add any parameterized constructor, the compiler stops generating the default constructor.',
      'Frameworks like Hibernate/JPA and Jackson require a no-arg constructor.',
      'Initializes fields to sensible defaults.',
    ],
    `public class DefaultConstructorDemo {
    String status;

    DefaultConstructorDemo() {
        this.status = "Pending Verification";
    }

    public static void main(String[] args) {
        DefaultConstructorDemo inv = new DefaultConstructorDemo();
        System.out.println("Initial Status: " + inv.status);
    }
}`,
    'Initial Status: Pending Verification',
  ],
  [
    '5. Parameterized Constructor',
    'Parameterized Constructor',
    'A parameterized constructor accepts arguments at object creation time so every instance starts in a valid, fully initialized state.',
    [
      'Prevents partially initialized objects.',
      'Allows validation inside the constructor before fields are set.',
      'Pairs naturally with final fields.',
    ],
    `public class PurchaseOrder {
    final String poNumber;
    final double value;

    PurchaseOrder(String poNumber, double value) {
        if (value < 0) throw new IllegalArgumentException("Negative PO value");
        this.poNumber = poNumber;
        this.value = value;
    }

    public static void main(String[] args) {
        PurchaseOrder po = new PurchaseOrder("PO-202618", 2500.0);
        System.out.println(po.poNumber + ": Rs." + po.value);
    }
}`,
    'PO-202618: Rs.2500.0',
  ],
  [
    '6. Constructor Overloading',
    'Constructor Overloading',
    'Constructor overloading defines multiple constructors in the same class with different parameter signatures. Use this(...) inside a constructor to delegate to another constructor and avoid duplicate initialization logic.',
    [
      'this(...) must be the very first statement in the constructor.',
      'Supports optional fields with sensible defaults.',
      'Cannot form circular constructor calls.',
    ],
    `public class InvoiceHeader {
    String voucherNo;
    String remarks;

    InvoiceHeader(String voucherNo) {
        this(voucherNo, "Standard Supply");
    }

    InvoiceHeader(String voucherNo, String remarks) {
        this.voucherNo = voucherNo;
        this.remarks = remarks;
    }

    public static void main(String[] args) {
        InvoiceHeader h = new InvoiceHeader("INV-101");
        System.out.println(h.voucherNo + " (" + h.remarks + ")");
    }
}`,
    'INV-101 (Standard Supply)',
  ],
  [
    '7. this Keyword',
    'this Keyword',
    'this is a reference to the current object instance inside a method or constructor. It resolves field shadowing (this.name = name), chains constructors (this(...)), and lets an object pass itself to other methods.',
    [
      'Cannot be used inside static methods because static methods have no instance.',
      'Fluent builders return this to enable method chaining.',
      'Clarifies instance field access.',
    ],
    `public class FluentQuery {
    private String filter = "";

    FluentQuery where(String clause) {
        this.filter = clause;
        return this;
    }

    public static void main(String[] args) {
        FluentQuery q = new FluentQuery().where("Vendor_ID = 1");
        System.out.println("Filter: " + q.filter);
    }
}`,
    'Filter: Vendor_ID = 1',
  ],
  [
    '8. static Keyword',
    'static Keyword',
    'The static modifier attaches a field, method, block, or nested class to the class itself rather than individual object instances. Static members are initialized once when the class loads and are shared across all objects.',
    [
      'Static methods cannot reference this, super, or non-static instance fields.',
      'Static initializer blocks (static { ... }) run once at class loading time.',
      'Access via ClassName.member (not object reference) for clarity.',
    ],
    `public class StaticDemo {
    static int createdCount = 0;

    StaticDemo() { createdCount++; }

    static void printCount() {
        System.out.println("Total created: " + createdCount);
    }

    public static void main(String[] args) {
        new StaticDemo();
        new StaticDemo();
        StaticDemo.printCount();
    }
}`,
    'Total created: 2',
  ],
  [
    '9. final Keyword',
    'final Keyword',
    'final enforces immutability or non-extensibility: a final variable can only be assigned once, a final method cannot be overridden by subclasses, and a final class (like String or Integer) cannot be extended.',
    [
      'For a final object reference, the reference cannot be reassigned, though mutable fields inside the object can still change.',
      'static final defines compile-time or runtime constants.',
      'Blank final instance fields must be initialized in every constructor.',
    ],
    `public final class TaxConfig {
    public static final double GST_RATE = 0.18;

    public static void main(String[] args) {
        final double base = 100.0;
        double total = base * (1 + GST_RATE);
        System.out.println("Total with GST: Rs." + total);
    }
}`,
    'Total with GST: Rs.118.0',
  ],
  [
    '10. Encapsulation',
    'Encapsulation',
    'Encapsulation bundles data (fields) and behavior (methods) inside a class while hiding internal fields as private and exposing controlled public getters/setters that enforce validation.',
    [
      'Protects object invariants (e.g., preventing negative balances).',
      'Allows changing internal storage without breaking external callers.',
      'Foundation of clean domain models.',
    ],
    `public class Wallet {
    private double balance;

    public void credit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Amount must be > 0");
        this.balance += amount;
    }

    public double getBalance() { return balance; }

    public static void main(String[] args) {
        Wallet w = new Wallet();
        w.credit(500);
        System.out.println("Balance: Rs." + w.getBalance());
    }
}`,
    'Balance: Rs.500.0',
  ],
  [
    '11. Inheritance',
    'Inheritance',
    'Inheritance (extends) allows a subclass to inherit non-private fields and methods from a superclass, modeling an IS-A relationship and enabling code reuse and runtime polymorphism.',
    [
      'Java supports single class inheritance (one direct superclass).',
      'Constructors are not inherited, but subclass constructors invoke super(...).',
      'Use inheritance only for genuine IS-A relationships; otherwise prefer composition.',
    ],
    `class BaseEntity {
    String createdBy = "system";
}

public class InvoiceEntity extends BaseEntity {
    String voucherNo = "INV-28";

    public static void main(String[] args) {
        InvoiceEntity inv = new InvoiceEntity();
        System.out.println(inv.voucherNo + " by " + inv.createdBy);
    }
}`,
    'INV-28 by system',
  ],
  [
    '12. Types of Inheritance',
    'Types of Inheritance',
    'Java supports Single (A -> B), Multilevel (A -> B -> C), and Hierarchical (A -> B, A -> C) inheritance with classes. Multiple inheritance of state is forbidden for classes to avoid the Diamond Problem, but multiple inheritance of contracts is supported via Interfaces.',
    [
      'Single: Dog extends Animal.',
      'Multilevel: Puppy extends Dog extends Animal.',
      'Multiple: class Invoice implements Printable, Auditable.',
    ],
    `interface Printable { void print(); }
interface Auditable { void audit(); }

public class MultiInterfaceDemo implements Printable, Auditable {
    public void print() { System.out.println("Printing..."); }
    public void audit() { System.out.println("Audited."); }

    public static void main(String[] args) {
        MultiInterfaceDemo d = new MultiInterfaceDemo();
        d.print(); d.audit();
    }
}`,
    'Printing...\nAudited.',
  ],
  [
    '13. super Keyword',
    'super Keyword',
    'super refers to the immediate parent class instance. It is used to invoke a parent constructor (super(...)), call an overridden parent method (super.method()), or access a hidden parent field.',
    [
      'super(...) must be the first statement in a subclass constructor.',
      'If omitted, javac inserts an implicit super() no-arg call.',
      'Useful when extending parent behavior instead of replacing it completely.',
    ],
    `class ParentService {
    void save() { System.out.println("Base validation passed"); }
}

public class ChildService extends ParentService {
    @Override
    void save() {
        super.save();
        System.out.println("Saved to DB");
    }

    public static void main(String[] args) {
        new ChildService().save();
    }
}`,
    'Base validation passed\nSaved to DB',
  ],
  [
    '14. Polymorphism',
    'Polymorphism',
    'Polymorphism ("many forms") lets a single interface or parent reference represent different underlying implementations. Java supports Compile-Time Polymorphism (method overloading) and Runtime Polymorphism (method overriding).',
    [
      'Enables writing generic code against abstractions (List, PaymentGateway).',
      'Makes systems easy to extend with new implementations without modifying callers.',
      'Core enabler of Strategy and Factory design patterns.',
    ],
    `interface PaymentMethod { void pay(double amt); }

public class PolymorphismDemo {
    public static void main(String[] args) {
        PaymentMethod upi = amt -> System.out.println("UPI paid Rs." + amt);
        PaymentMethod neft = amt -> System.out.println("NEFT paid Rs." + amt);
        upi.pay(250);
        neft.pay(500);
    }
}`,
    'UPI paid Rs.250.0\nNEFT paid Rs.500.0',
  ],
  [
    '15. Compile-Time Polymorphism',
    'Compile-Time Polymorphism (Static Binding)',
    'Compile-time polymorphism is achieved through method overloading. The compiler decides which overloaded method to invoke at compile time based solely on the reference types, count, and order of arguments.',
    [
      'Also called static binding or early binding.',
      'Zero runtime dispatch overhead.',
      'Works for both static and instance methods.',
    ],
    `public class CompileTimePoly {
    static void log(String msg) { System.out.println("[INFO] " + msg); }
    static void log(String msg, int code) { System.out.println("[" + code + "] " + msg); }

    public static void main(String[] args) {
        log("Server started");
        log("Invoice created", 201);
    }
}`,
    '[INFO] Server started\n[201] Invoice created',
  ],
  [
    '16. Runtime Polymorphism',
    'Runtime Polymorphism (Dynamic Dispatch)',
    'Runtime polymorphism occurs when a parent reference points to a child object and calls an overridden method. The JVM resolves which implementation to execute at runtime based on the actual object type on the Heap.',
    [
      'Also called dynamic method dispatch or late binding.',
      'Only instance methods are polymorphic; static methods and fields use reference type.',
      'Requires inheritance + method overriding + upcasting.',
    ],
    `class Notifier {
    void send() { System.out.println("Generic alert"); }
}
class EmailNotifier extends Notifier {
    @Override void send() { System.out.println("Email alert sent"); }
}

public class RuntimePoly {
    public static void main(String[] args) {
        Notifier n = new EmailNotifier(); // Upcasting
        n.send(); // Calls EmailNotifier.send() at runtime
    }
}`,
    'Email alert sent',
  ],
  [
    '17. Method Overloading',
    'Method Overloading in OOP',
    'Overloading lets a class define multiple methods with the same name and different parameter signatures, providing convenient entry points for varying inputs.',
    [
      'Parameters must differ in count, type, or order.',
      'Return type and access modifier can differ, but cannot be the only difference.',
      'Can overload constructors as well as methods.',
    ],
    `public class SearchOverload {
    static void findInvoice(long id) { System.out.println("By ID: " + id); }
    static void findInvoice(String voucherNo) { System.out.println("By Voucher: " + voucherNo); }

    public static void main(String[] args) {
        findInvoice(28L);
        findInvoice("INV-2026");
    }
}`,
    'By ID: 28\nBy Voucher: INV-2026',
  ],
  [
    '18. Method Overriding',
    'Method Overriding',
    'Method overriding allows a subclass to provide a specialized implementation of a method already defined in its superclass using the exact same name and parameter list.',
    [
      'Always annotate with @Override so the compiler verifies the signature.',
      'Access level cannot be more restrictive than the parent (e.g. public -> protected is illegal).',
      'Checked exceptions thrown cannot be broader than the parent method.',
    ],
    `class DiscountPolicy {
    double rate() { return 0.05; }
}

public class VipDiscountPolicy extends DiscountPolicy {
    @Override
    double rate() { return 0.15; }

    public static void main(String[] args) {
        DiscountPolicy p = new VipDiscountPolicy();
        System.out.println("Discount: " + (p.rate() * 100) + "%");
    }
}`,
    'Discount: 15.0%',
  ],
  [
    '19. Abstraction',
    'Abstraction',
    'Abstraction hides internal implementation details and exposes only essential operations to the caller. In Java, abstraction is achieved through abstract classes and interfaces.',
    [
      'Reduces complexity by letting callers depend on contracts, not concrete internals.',
      'Makes swapping implementations (e.g., Mock vs Real SQL repository) effortless.',
      'Core principle behind Dependency Inversion.',
    ],
    `interface StorageService {
    void save(String fileName);
}

class LocalStorage implements StorageService {
    public void save(String fileName) { System.out.println("Saved locally: " + fileName); }
}

public class AbstractionDemo {
    public static void main(String[] args) {
        StorageService storage = new LocalStorage();
        storage.save("invoice.pdf");
    }
}`,
    'Saved locally: invoice.pdf',
  ],
  [
    '20. Abstract Class',
    'Abstract Class',
    'An abstract class (declared with abstract) cannot be instantiated directly and is meant to be subclassed. It can contain both abstract methods (no body) and concrete methods, as well as instance fields and constructors.',
    [
      'Use when related classes share common state or base template logic.',
      'Subclasses must implement all inherited abstract methods unless also declared abstract.',
      'Supports constructors invoked via super() from subclasses.',
    ],
    `abstract class Exporter {
    abstract String format();
    void export(String data) {
        System.out.println("Exporting [" + format() + "]: " + data);
    }
}

public class CsvExporter extends Exporter {
    String format() { return "CSV"; }
    public static void main(String[] args) {
        new CsvExporter().export("id,amount");
    }
}`,
    'Exporting [CSV]: id,amount',
  ],
  [
    '21. Interface',
    'Interface in Java',
    'An interface defines a pure contract of abstract methods (plus optional default, static, and private helper methods since Java 8/9). Classes sign the contract using implements.',
    [
      'Fields in an interface are implicitly public static final.',
      'Methods without default/static/private are implicitly public abstract.',
      'A single-abstract-method interface is a Functional Interface.',
    ],
    `interface TaxCalculator {
    double computeTax(double amount);
}

public class GstCalculator implements TaxCalculator {
    public double computeTax(double amount) { return amount * 0.18; }

    public static void main(String[] args) {
        TaxCalculator calc = new GstCalculator();
        System.out.println("GST: Rs." + calc.computeTax(1000));
    }
}`,
    'GST: Rs.180.0',
  ],
  [
    '22. Multiple Inheritance using Interfaces',
    'Multiple Inheritance using Interfaces',
    'A Java class can implement multiple interfaces at once. If two implemented interfaces provide a default method with the exact same signature, the implementing class must override it to resolve the conflict.',
    [
      'Avoids the state-ambiguity Diamond Problem of multiple class inheritance.',
      'Use InterfaceName.super.method() inside the override to delegate if desired.',
      'Cleanly composes orthogonal capabilities.',
    ],
    `interface A { default void greet() { System.out.println("Hello from A"); } }
interface B { default void greet() { System.out.println("Hello from B"); } }

public class MultiDefault implements A, B {
    @Override
    public void greet() {
        A.super.greet();
    }
    public static void main(String[] args) { new MultiDefault().greet(); }
}`,
    'Hello from A',
  ],
  [
    '23. Access Modifiers',
    'Access Modifiers',
    'Java controls visibility with 4 access levels: private (same class only), default/package-private (same package), protected (same package + subclasses anywhere), and public (everywhere).',
    [
      'private: strongest encapsulation for fields and internal helpers.',
      'package-private (no keyword): good for internal module collaboration.',
      'protected: allows subclass extension across packages.',
    ],
    `public class AccessDemo {
    private String secret = "Hidden";
    String packageVisible = "SamePkg";
    protected String forChildren = "Subclasses";
    public String open = "Everyone";

    public static void main(String[] args) {
        AccessDemo d = new AccessDemo();
        System.out.println(d.secret + " | " + d.open);
    }
}`,
    'Hidden | Everyone',
  ],
  [
    '24. Packages',
    'Packages in Java',
    'Packages organize related classes and interfaces into hierarchical namespaces (like com.sstech.vendor.service), preventing naming conflicts and supporting access control.',
    [
      'Directory structure on disk must mirror the package name.',
      'Built-in packages include java.lang, java.util, java.io, java.time.',
      'Static imports (import static Math.PI;) import static members directly.',
    ],
    `package com.sstech.portal;

import java.util.List;

public class PackageDemo {
    public static void main(String[] args) {
        List<String> modules = List.of("Auth", "Invoices", "Payments");
        System.out.println("Package modules: " + modules);
    }
}`,
    'Package modules: [Auth, Invoices, Payments]',
  ],
  [
    '25. Association',
    'Association (HAS-A Relationship)',
    'Association represents a general relationship between two independent classes where one object uses or references another (e.g., Vendor and Outlet). Both objects can exist independently.',
    [
      'Can be 1-to-1, 1-to-many, or many-to-many.',
      'Neither object owns the other\'s lifecycle.',
      'Modeled as fields or method parameters.',
    ],
    `class Outlet { String name; Outlet(String n) { name = n; } }

public class VendorLink {
    String vendor;
    Outlet outlet; // Association
    VendorLink(String v, Outlet o) { vendor = v; outlet = o; }

    public static void main(String[] args) {
        Outlet ck = new Outlet("CK Bangalore");
        VendorLink link = new VendorLink("Nndi Dairy", ck);
        System.out.println(link.vendor + " -> " + link.outlet.name);
    }
}`,
    'Nndi Dairy -> CK Bangalore',
  ],
  [
    '26. Aggregation',
    'Aggregation (Weak HAS-A)',
    'Aggregation is a specialized form of association where a parent container holds references to child objects, but the child objects are created externally and survive even if the container is destroyed.',
    [
      'Example: Department has Professors; deleting Department doesn\'t destroy Professors.',
      'Child objects are injected from outside (constructor/setter).',
      'Represents weak ownership.',
    ],
    `import java.util.List;

class Sku { String name; Sku(String n) { name = n; } }

public class Catalog {
    List<Sku> skus; // Aggregation: SKUs exist independently
    Catalog(List<Sku> skus) { this.skus = skus; }

    public static void main(String[] args) {
        var bun = new Sku("Burger Bun");
        Catalog cat = new Catalog(List.of(bun));
        System.out.println("Catalog item: " + cat.skus.get(0).name);
    }
}`,
    'Catalog item: Burger Bun',
  ],
  [
    '27. Composition',
    'Composition (Strong HAS-A)',
    'Composition is a strong ownership HAS-A relationship where the child object is created and owned by the parent; if the parent is destroyed, its child parts are destroyed too.',
    [
      'Example: Invoice owns its LineItems; Car owns its Engine.',
      'Child is instantiated inside the parent (private final).',
      'Prefer composition over inheritance for flexible code reuse.',
    ],
    `import java.util.ArrayList;
import java.util.List;

public class InvoiceDoc {
    private static class LineItem {
        String name; double total;
        LineItem(String n, double t) { name = n; total = t; }
    }
    private final List<LineItem> lines = new ArrayList<>();

    void addLine(String name, double total) { lines.add(new LineItem(name, total)); }

    public static void main(String[] args) {
        InvoiceDoc doc = new InvoiceDoc();
        doc.addLine("Bun", 60.0);
        System.out.println("Owned lines: " + doc.lines.size());
    }
}`,
    'Owned lines: 1',
  ],
]

const L4: TopicTuple[] = [
  [
    '1. Exception Handling',
    'Exception Handling',
    'Exception handling is Java\'s structured mechanism for catching and recovering from runtime errors without crashing the JVM. All throwables inherit from java.lang.Throwable, branching into Error (serious JVM failures) and Exception (recoverable application errors).',
    [
      'Keeps error-handling logic separate from normal business logic.',
      'Checked exceptions are enforced at compile time; Unchecked (RuntimeException) are not.',
      'Never catch Throwable or Error in normal application code.',
    ],
    `public class ExceptionIntro {
    public static void main(String[] args) {
        try {
            int result = Integer.parseInt("not-a-number");
            System.out.println(result);
        } catch (NumberFormatException ex) {
            System.out.println("Handled safely: " + ex.getMessage());
        }
    }
}`,
    'Handled safely: For input string: "not-a-number"',
  ],
  [
    '2. try-catch',
    'try-catch Block',
    'The try block encloses statements that might fail, and the catch block intercepts a matching exception type so the program can log, fall back, or display a friendly error.',
    [
      'Keep try blocks focused on the risky lines only.',
      'Log the exception or propagate a meaningful error—avoid empty catch blocks.',
      'Execution resumes after the try-catch once handled.',
    ],
    `public class TryCatchDemo {
    public static void main(String[] args) {
        try {
            int[] arr = {10, 20};
            System.out.println(arr[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Invalid index accessed!");
        }
        System.out.println("Program continues normally.");
    }
}`,
    'Invalid index accessed!\nProgram continues normally.',
  ],
  [
    '3. Multiple Catch',
    'Multiple Catch & Multi-Catch',
    'You can attach multiple catch blocks to handle different exception types separately (ordered from most specific to most general), or combine unrelated exceptions in one catch using the pipe operator (|).',
    [
      'Putting catch (Exception e) before a specific subclass causes a compile error.',
      'In multi-catch (catch (IOException | SQLException e)), e is implicitly final.',
      'Improves clarity when different failures need different responses.',
    ],
    `public class MultiCatchDemo {
    public static void main(String[] args) {
        String[] inputs = {null, "abc"};
        for (String s : inputs) {
            try {
                System.out.println(s.length() + Integer.parseInt(s));
            } catch (NullPointerException | NumberFormatException e) {
                System.out.println("Invalid input: " + e.getClass().getSimpleName());
            }
        }
    }
}`,
    'Invalid input: NullPointerException\nInvalid input: NumberFormatException',
  ],
  [
    '4. finally',
    'finally Block',
    'The finally block always executes after try/catch completes—whether an exception was thrown, caught, or a return statement executed—making it ideal for cleanup.',
    [
      'Skipped only if the JVM exits (System.exit) or crashes.',
      'Avoid putting return inside finally (it suppresses exceptions!).',
      'For AutoCloseable resources, prefer try-with-resources.',
    ],
    `public class FinallyDemo {
    static String test() {
        try {
            return "Returning from try";
        } finally {
            System.out.println("Finally block ran before return!");
        }
    }

    public static void main(String[] args) {
        System.out.println(test());
    }
}`,
    'Finally block ran before return!\nReturning from try',
  ],
  [
    '5. throw',
    'throw Keyword',
    'The throw keyword explicitly raises an exception object from your code when a business rule or precondition is violated.',
    [
      'Followed by a single Throwable instance: throw new IllegalArgumentException(...);',
      'Immediately unwinds the call stack until a matching catch is found.',
      'Standard way to fail fast on invalid arguments.',
    ],
    `public class ThrowDemo {
    static void recordPayment(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Payment must be > 0, got: " + amount);
        }
        System.out.println("Recorded Rs." + amount);
    }

    public static void main(String[] args) {
        try {
            recordPayment(-50);
        } catch (IllegalArgumentException e) {
            System.out.println("Blocked: " + e.getMessage());
        }
    }
}`,
    'Blocked: Payment must be > 0, got: -50.0',
  ],
  [
    '6. throws',
    'throws Keyword',
    'The throws clause in a method signature declares that the method does not handle specific checked exceptions itself and passes responsibility to its caller.',
    [
      'Required for checked exceptions that are not caught inside the method.',
      'Can list multiple exceptions separated by commas.',
      'Documents failure contracts for callers.',
    ],
    `import java.io.IOException;

public class ThrowsDemo {
    static void loadConfig(boolean missing) throws IOException {
        if (missing) throw new IOException("Config file missing");
        System.out.println("Config loaded");
    }

    public static void main(String[] args) {
        try {
            loadConfig(true);
        } catch (IOException e) {
            System.out.println("Caller handled: " + e.getMessage());
        }
    }
}`,
    'Caller handled: Config file missing',
  ],
  [
    '7. Custom Exceptions',
    'Custom Exceptions',
    'Custom exceptions model domain-specific failures (like OverpaymentException or InsufficientStockException) by extending Exception (checked) or RuntimeException (unchecked).',
    [
      'Extend RuntimeException in Spring Boot so @Transactional rolls back automatically.',
      'Include useful fields like errorCode or remainingBalance.',
      'Makes GlobalExceptionHandler (@RestControllerAdvice) clean.',
    ],
    `class OverpaymentException extends RuntimeException {
    OverpaymentException(String msg) { super(msg); }
}

public class CustomExceptionDemo {
    public static void main(String[] args) {
        double outstanding = 150.0, paying = 200.0;
        try {
            if (paying > outstanding) throw new OverpaymentException("Exceeds balance Rs." + outstanding);
        } catch (OverpaymentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,
    'Error: Exceeds balance Rs.150.0',
  ],
  [
    '8. Checked Exceptions',
    'Checked Exceptions',
    'Checked exceptions inherit from Exception (excluding RuntimeException) and are verified by the compiler. Callers MUST either catch them or declare them with throws.',
    [
      'Examples: IOException, SQLException, ParseException.',
      'Represent recoverable external environment failures.',
      'Enforced strictly at compile time by javac.',
    ],
    `import java.text.ParseException;
import java.text.SimpleDateFormat;

public class CheckedDemo {
    public static void main(String[] args) {
        try {
            var dt = new SimpleDateFormat("yyyy-MM-dd").parse("2026-12-17");
            System.out.println("Parsed: " + dt);
        } catch (ParseException e) {
            System.out.println("Invalid date format");
        }
    }
}`,
    'Parsed: Thu Dec 17 00:00:00 IST 2026',
  ],
  [
    '9. Unchecked Exceptions',
    'Unchecked Exceptions',
    'Unchecked exceptions inherit from RuntimeException (or Error) and are NOT checked at compile time. They typically indicate programming bugs or invalid caller arguments.',
    [
      'Examples: NullPointerException, IllegalArgumentException, ArithmeticException.',
      'Do not clutter method signatures with throws declarations.',
      'Validate inputs early to prevent them.',
    ],
    `public class UncheckedDemo {
    public static void main(String[] args) {
        String text = null;
        try {
            System.out.println(text.length());
        } catch (NullPointerException e) {
            System.out.println("Caught unchecked NPE safely");
        }
    }
}`,
    'Caught unchecked NPE safely',
  ],
  [
    '10. Wrapper Classes',
    'Wrapper Classes',
    'Wrapper classes (Byte, Short, Integer, Long, Float, Double, Character, Boolean) wrap primitive values as objects so they can be stored in Collections/Generics and hold null.',
    [
      'All wrapper classes are immutable and final.',
      'Provide parsing helpers: Integer.parseInt("42"), Double.valueOf("9.5").',
      'Compare wrapper objects with .equals(), NOT == (except small cached values).',
    ],
    `public class WrapperDemo {
    public static void main(String[] args) {
        Integer a = Integer.valueOf("42");
        Double b = Double.valueOf(12.5);
        System.out.println("Sum: " + (a + b) + ", Max int: " + Integer.MAX_VALUE);
    }
}`,
    'Sum: 54.5, Max int: 2147483647',
  ],
  [
    '11. Autoboxing',
    'Autoboxing',
    'Autoboxing is the automatic conversion inserted by the Java compiler from a primitive value (int) to its wrapper object (Integer) when an object is expected.',
    [
      'Calls Integer.valueOf(x) behind the scenes.',
      'Integer caches values from -128 to 127.',
      'Avoid excessive autoboxing inside tight performance-critical loops.',
    ],
    `import java.util.ArrayList;
import java.util.List;

public class AutoboxingDemo {
    public static void main(String[] args) {
        List<Integer> ids = new ArrayList<>();
        ids.add(10); // int 10 autoboxed to Integer.valueOf(10)
        ids.add(20);
        System.out.println("IDs: " + ids);
    }
}`,
    'IDs: [10, 20]',
  ],
  [
    '12. Unboxing',
    'Unboxing',
    'Unboxing automatically converts a wrapper object (Integer) back into its primitive value (int) during arithmetic or assignment to a primitive variable.',
    [
      'Calls .intValue() behind the scenes.',
      'Unboxing a null wrapper reference throws NullPointerException!',
      'Always null-check nullable wrapper fields before arithmetic.',
    ],
    `public class UnboxingDemo {
    public static void main(String[] args) {
        Integer qty = 4;
        int total = qty * 25; // qty unboxed to 4
        System.out.println("Total: " + total);
    }
}`,
    'Total: 100',
  ],
  [
    '13. Enum',
    'Enum in Java',
    'An enum defines a fixed, type-safe set of named constants. Unlike C/C++ enums, Java enums are full classes that can declare fields, private constructors, and methods.',
    [
      'Implicitly extends java.lang.Enum (so cannot extend another class).',
      'Safe to compare with == and switch without null issues when constant is on the left.',
      'Provides values() and valueOf(String) automatically.',
    ],
    `public class EnumDemo {
    enum PaymentStatus {
        PENDING(0), PARTIAL(1), PAID(2);
        final int code;
        PaymentStatus(int code) { this.code = code; }
    }

    public static void main(String[] args) {
        PaymentStatus st = PaymentStatus.PARTIAL;
        System.out.println(st + " (code=" + st.code + ")");
    }
}`,
    'PARTIAL (code=1)',
  ],
  [
    '14. Inner Classes',
    'Member Inner Classes',
    'A non-static inner class is defined inside an outer class and holds an implicit reference to its enclosing outer instance, allowing direct access even to private outer fields.',
    [
      'Cannot be instantiated without an outer class instance (outer.new Inner()).',
      'Useful when a helper object makes sense only in the context of one outer object.',
      'Holds a hidden reference to Outer.this.',
    ],
    `public class OuterWallet {
    private double balance = 300.0;

    class AuditView {
        void print() { System.out.println("Inner sees balance: Rs." + balance); }
    }

    public static void main(String[] args) {
        OuterWallet w = new OuterWallet();
        OuterWallet.AuditView view = w.new AuditView();
        view.print();
    }
}`,
    'Inner sees balance: Rs.300.0',
  ],
  [
    '15. Anonymous Classes',
    'Anonymous Classes',
    'An anonymous class declares and instantiates an unnamed one-off subclass or interface implementation inline. While lambdas replaced them for single-method interfaces, anonymous classes are still required for abstract classes or multi-method interfaces.',
    [
      'Defined and instantiated in a single expression.',
      'Can access effectively final local variables from enclosing scope.',
      'Compiles to Outer$1.class.',
    ],
    `abstract class Greeting {
    abstract void sayHello();
}

public class AnonymousDemo {
    public static void main(String[] args) {
        Greeting g = new Greeting() {
            @Override void sayHello() { System.out.println("Hello from anonymous class!"); }
        };
        g.sayHello();
    }
}`,
    'Hello from anonymous class!',
  ],
  [
    '16. Nested Classes',
    'Static Nested Classes',
    'A static nested class is declared static inside an outer class. It does NOT hold a reference to any outer instance, making it lightweight and ideal for Builder classes or helper structs.',
    [
      'Instantiated without an outer object: new Outer.Nested().',
      'Can access private static members of the outer class.',
      'Preferred over non-static inner classes whenever outer instance access is unnecessary.',
    ],
    `public class ReportConfig {
    static class Builder {
        String format = "PDF";
        Builder format(String f) { this.format = f; return this; }
    }

    public static void main(String[] args) {
        var b = new ReportConfig.Builder().format("CSV");
        System.out.println("Format: " + b.format);
    }
}`,
    'Format: CSV',
  ],
  [
    '17. Object Class',
    'Object Class (java.lang.Object)',
    'java.lang.Object is the root superclass of every class in Java. Every object inherits its core methods: toString(), equals(), hashCode(), getClass(), clone(), wait(), notify(), and notifyAll().',
    [
      'Provides universal polymorphism (Object[] can hold any reference type).',
      'Override equals(), hashCode(), and toString() in domain/value classes.',
      'getClass() returns the exact runtime Class<?> metadata.',
    ],
    `public class ObjectClassDemo {
    public static void main(String[] args) {
        Object val = 12345;
        System.out.println("Runtime class: " + val.getClass().getName());
        System.out.println("toString     : " + val.toString());
    }
}`,
    'Runtime class: java.lang.Integer\ntoString     : 12345',
  ],
  [
    '18. equals()',
    'equals() Method',
    'equals(Object o) defines logical equality based on object fields rather than memory identity (==). Always check this == o, null, and getClass() (or instanceof) before comparing fields.',
    [
      'Must be reflexive, symmetric, transitive, consistent, and return false for null.',
      'Default Object.equals() only checks reference equality (this == obj).',
      'Must be paired with hashCode().',
    ],
    `import java.util.Objects;

public class EqualsDemo {
    final int id;
    EqualsDemo(int id) { this.id = id; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof EqualsDemo other)) return false;
        return this.id == other.id;
    }

    @Override
    public int hashCode() { return Objects.hash(id); }

    public static void main(String[] args) {
        System.out.println(new EqualsDemo(7).equals(new EqualsDemo(7)));
    }
}`,
    'true',
  ],
  [
    '19. hashCode()',
    'hashCode() Method',
    'hashCode() returns a 32-bit integer hash used by hash-based collections (HashMap, HashSet) to determine which bucket an object belongs to.',
    [
      'Contract: if a.equals(b) is true, then a.hashCode() == b.hashCode() MUST be true.',
      'Breaking this contract causes HashMap.get() and HashSet.contains() to silently fail!',
      'Use Objects.hash(field1, field2) for clean implementation.',
    ],
    `import java.util.*;

public class HashCodeDemo {
    record Key(int vendorId, String voucherNo) {}

    public static void main(String[] args) {
        Key k1 = new Key(1, "INV-28");
        Key k2 = new Key(1, "INV-28");
        Map<Key, Double> map = new HashMap<>();
        map.put(k1, 250.0);
        System.out.println("Lookup with k2: Rs." + map.get(k2));
    }
}`,
    'Lookup with k2: Rs.250.0',
  ],
  [
    '20. toString()',
    'toString() Method',
    'toString() returns a human-readable text summary of an object. It is automatically called by System.out.println(obj), string concatenation, and debuggers.',
    [
      'Default Object.toString() outputs ClassName@hexHashCode.',
      'Override it in entities/DTOs for clean logs (never include passwords/secrets!).',
      'Java records auto-generate a clean toString().',
    ],
    `public class ToStringDemo {
    String voucherNo = "INV-1801";
    double total = 60.0;

    @Override
    public String toString() {
        return "Invoice[voucherNo=" + voucherNo + ", total=" + total + "]";
    }

    public static void main(String[] args) {
        System.out.println(new ToStringDemo());
    }
}`,
    'Invoice[voucherNo=INV-1801, total=60.0]',
  ],
  [
    '21. Cloneable',
    'Cloneable Interface',
    'Implementing the marker interface Cloneable allows a class to call super.clone() to create a field-by-field shallow copy. For mutable nested fields, you must clone them explicitly for a deep copy.',
    [
      'Without Cloneable, Object.clone() throws CloneNotSupportedException.',
      'Shallow copy shares references to mutable nested objects.',
      'Modern Java often prefers copy constructors or immutable records instead of clone().',
    ],
    `public class CloneDemo implements Cloneable {
    int qty;
    CloneDemo(int qty) { this.qty = qty; }

    @Override
    public CloneDemo clone() throws CloneNotSupportedException {
        return (CloneDemo) super.clone();
    }

    public static void main(String[] args) throws Exception {
        CloneDemo a = new CloneDemo(5);
        CloneDemo b = a.clone();
        b.qty = 10;
        System.out.println("a.qty=" + a.qty + ", b.qty=" + b.qty);
    }
}`,
    'a.qty=5, b.qty=10',
  ],
  [
    '22. Immutable Classes',
    'Immutable Classes',
    'An immutable class guarantees its state never changes after construction. To make a class immutable: (1) mark the class final, (2) mark all fields private final, (3) omit setters, and (4) make defensive copies of mutable inputs/outputs (like Date or List).',
    [
      'Inherently thread-safe—can be shared across threads with zero locks.',
      'Safe to use as Map keys and Set elements.',
      'Java 16+ record provides concise shallow immutability.',
    ],
    `import java.util.List;

public final class ImmutableOrder {
    private final String orderNo;
    private final List<String> items;

    public ImmutableOrder(String orderNo, List<String> items) {
        this.orderNo = orderNo;
        this.items = List.copyOf(items); // defensive unmodifiable copy
    }

    public String getOrderNo() { return orderNo; }
    public List<String> getItems() { return items; }

    public static void main(String[] args) {
        var order = new ImmutableOrder("PO-18", List.of("Bun", "Milk"));
        System.out.println(order.getOrderNo() + " -> " + order.getItems());
    }
}`,
    'PO-18 -> [Bun, Milk]',
  ],
]

export const JAVA_L1_TO_L4 = [
  ...buildJavaLevel(1, 'Level 1: Java Fundamentals', 'Foundation', L1),
  ...buildJavaLevel(2, 'Level 2: Strings and Methods', 'Foundation', L2),
  ...buildJavaLevel(3, 'Level 3: Object-Oriented Programming (OOP)', 'Foundation', L3),
  ...buildJavaLevel(4, 'Level 4: Core Java Advanced', 'Intermediate', L4),
]
