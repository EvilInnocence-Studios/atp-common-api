import React from 'react';
import { Index } from 'ts-functional/dist/types';

const formatValue = (value: any) => {
    if (value === null || value === undefined) {
        return "";
    }
    if (typeof value === "string") {
        return value.includes("\n")
            ? <pre style={{ whiteSpace: "pre-wrap", margin: 0, fontFamily: "monospace" }}>{value}</pre>
            : value;
    }
    if (typeof value === "object") {
        try {
            return <pre style={{ whiteSpace: "pre-wrap", margin: 0, fontFamily: "monospace" }}>{JSON.stringify(value, null, 2)}</pre>;
        } catch {
            return String(value);
        }
    }
    return String(value);
};

export const ErrorReport = (props:Index<any>) => <>
    <style>
        {`
            table {
                width: 100%;
                border-collapse: collapse;
            }
            th, td {
                padding: 5px;
                text-align: left;
                vertical-align: top;
            }
            tbody tr:nth-child(odd) {
                background-color: #f2f2f2;
            }
            tbody tr:nth-child(even) {
                background-color: #ffffff;
            }
        `}
    </style>
    <div>
        <h1>Error Report</h1>
        <table>
            <thead>
                <tr>
                    <th>Field</th>
                    <th>Value</th>
                </tr>
            </thead>
            <tbody>
                {Object.keys(props).map((key) => 
                    <tr key={key}>
                        <td>{key}</td>
                        <td>{formatValue(props[key])}</td>
                    </tr>
                )}
            </tbody>
        </table>
    </div>
</>;