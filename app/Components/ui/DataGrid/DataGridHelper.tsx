import { fetchData } from "../../Data/API";

export class DataGridHelper {
    private static pendingRequests: Map<string, Promise<any>> = new Map();
    private url = "";
    private Data: any[] = [];
    private schema: string | undefined;

    constructor() {

    }

    private getValueByPath(source: any, path?: string) {
        if (!path || !source) return source;
        return path.split(".").reduce((acc: any, key: string) => acc?.[key], source);
    }

    private normalizeData(payload: any) {
        const resolved = this.getValueByPath(payload, this.schema);
        if (Array.isArray(resolved)) return resolved;
        if (Array.isArray(payload)) return payload;
        return [];
    }

    setData(data: any) {
        this.Data = this.normalizeData(data);
    }

    setUrl(url: string) {
        this.url = url;
    }

    setSchema(schema?: string) {
        this.schema = schema;
    }

    getData() {
        if (this.url) {
            this.callDataSource(this.url);
        }
        return this.Data;
    }

    async callDataSource(url: string): Promise<any> {
        try {
            let request = DataGridHelper.pendingRequests.get(url);
            if (!request) {
                request = fetchData(url);
                DataGridHelper.pendingRequests.set(url, request);
            }

            const response = await request;
            this.Data = this.normalizeData(response);
            return this.Data;
        } catch (ex: any) {
            console.log(`Error occured in callDataSource: ${ex?.message || ex}`);
        } finally {
            DataGridHelper.pendingRequests.delete(url);
        }
    }
}
