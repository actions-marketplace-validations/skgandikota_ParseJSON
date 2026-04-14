# ParseJSON GitHub Action

Parse a JSON string and extract values using dot notation paths. Designed to chain after any action that outputs JSON (like [FetchUrl](https://github.com/skgandikota/FetchUrl)).

## Inputs

| Input   | Required | Description |
|---------|----------|-------------|
| `json`  | **Yes**  | The JSON string to parse |
| `path`  | No       | Dot notation path to extract a single value (e.g. `user.name`, `items[0].id`) |
| `paths` | No       | JSON object mapping output names to paths (e.g. `{"name": "user.name", "id": "user.id"}`) |

## Outputs

| Output      | Description |
|-------------|-------------|
| `value`     | Extracted value from `path` input |
| `values`    | JSON object with all values from `paths` input |
| `keys`      | Comma-separated top-level keys |
| `length`    | Array length or object key count |
| `is_array`  | `true` if root is an array |
| `is_object` | `true` if root is an object |
| *(dynamic)* | Each key in `paths` is also set as its own output |

## Examples

### Extract a single value

```yaml
- name: Fetch API
  id: api
  uses: skgandikota/FetchUrl@v2
  with:
    url: "https://api.github.com/repos/skgandikota/FetchUrl"

- name: Get repo stars
  id: parse
  uses: skgandikota/ParseJSON@v1
  with:
    json: "${{ steps.api.outputs.body }}"
    path: "stargazers_count"

- run: echo "Stars: ${{ steps.parse.outputs.value }}"
```

### Extract multiple values

```yaml
- name: Parse user data
  id: parse
  uses: skgandikota/ParseJSON@v1
  with:
    json: '${{ steps.api.outputs.body }}'
    paths: '{"name": "owner.login", "stars": "stargazers_count", "lang": "language"}'

- run: |
    echo "Owner: ${{ steps.parse.outputs.name }}"
    echo "Stars: ${{ steps.parse.outputs.stars }}"
    echo "Language: ${{ steps.parse.outputs.lang }}"
```

### Array access

```yaml
- name: Parse array
  id: parse
  uses: skgandikota/ParseJSON@v1
  with:
    json: '${{ steps.api.outputs.body }}'
    path: "items[0].name"
```

## License

MIT
