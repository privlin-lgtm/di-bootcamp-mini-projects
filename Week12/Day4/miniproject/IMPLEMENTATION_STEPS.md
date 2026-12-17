# Mini Project: Error Boundary Implementation Steps

1. Download the provided starter project files into this folder.
2. Install the project dependencies with `npm install`.
3. Start the application and reproduce the rendering crash by clicking **Replace string with object**.
4. Create an `ErrorBoundary` class component.
5. Add error and error-information properties to the boundary state.
6. Use `componentDidCatch()` to store the error details.
7. Render fallback UI containing the captured error when a descendant crashes.
8. In `ColumnRight`, wrap only the second paragraph with `ErrorBoundary`.
9. Click **Replace string with object** and verify that the boundary replaces only the failed section.
10. Verify that the header and left column remain available after the rendering error.
11. Click **Get images** and verify that two images are loaded from the API.
12. Verify that **Invoke event handler** still reports its error in DevTools because error boundaries do not catch event-handler errors.
13. Add automated tests for image loading, render-error isolation, and event-handler behavior.
14. Run the complete test suite and production build.
