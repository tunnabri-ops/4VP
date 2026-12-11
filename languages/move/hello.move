module hello::hello {
    use std::debug;

    public fun main() {
        debug::print(&b"Hello, World!");
    }
}
